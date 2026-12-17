#!/usr/bin/env python3
"""Transcreve e confere a edição digital original do Caderno de Bolso.

Execute na raiz: python scripts/extract-caderno-native.py [--check]
Dependência de geração: PyMuPDF==1.26.6. A aplicação consome apenas JSON.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
from collections import Counter
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import urlsplit

import fitz


ROOT = Path(__file__).resolve().parents[1]
SOURCE_URL = "/materiais/caderno-cti-adulto-digital.pdf"
SOURCE = ROOT / "public" / SOURCE_URL.lstrip("/")
OUTPUT = ROOT / "public/caderno/nativo/conteudo.json"
AUDIT = ROOT / "docs/CADERNO-NATIVO-COBERTURA.md"
SOURCE_SHA = "a972f44330d1149e06eec607bc39ce314fb607e3d07f7c3c271864459107a0c8"

# Os rótulos de alerta classificados aqui são parágrafos da edição original.
# O texto clínico de cada bloco continua vindo do PDF.
ALERT_PREFIXES = (
    "Resultado inesperado:", "A programação e as mudanças de suporte",
    "Extubação, obstrução ou falha ventilatória:", "Na equipe de enfermagem, a aspiração",
    "Complete com membros e ventilação", "Complete na página 14",
    "Some também respiração e voz.", "Sedação profunda, bloqueio muscular",
    "Preserve sistema e técnica asséptica.", "Para cultura, utilize",
    "Interrupção ou extravasamento de", "Via, diluição e titulação",
    "Unidades devem ser compatíveis.", "Desfibrilação e demais medidas seguem",
    "Esses rótulos são referências farmacológicas", "KCl concentrado nunca é IV direto.",
    "Sem resposta, sem respiração normal e sem", "OBS:",
)
ALERT_SECTIONS = {
    "Mudança importante", "Limitação a registrar", "Quando não é testável",
    "Mudança neurológica", "Ostomias e sinais de alerta", "Se a bomba alarmar",
    "Se houver alteração", "Mudança que exige avaliação", "Avaliação da dor",
}
CARE_SECTIONS = {"Cuidados do dia a dia", "Aspiração de vias aéreas", "O que acompanhar"}
PROCEDURE_SECTIONS = {
    "Antes dos cuidados", "Leia o leito", "Organize o turno", "Sequência de leitura",
    "Resposta inicial", "Cinco campos", "Na nova avaliação", "Sequência",
    "Como responder", "Roteiro para falar", "SBAR diante de uma mudança",
    "Antes do transporte", "Ao terminar qualquer cuidado",
}
VALUE_SECTIONS = {"Cálculo", "BH do período", "Balanço e diurese", "Infusão",
                  "PAM aproximada", "Conversões", "Dose para volume", "Concentração final"}
CARE_CATEGORIES = {"DISPOSITIVOS E CUIDADOS", "MEDICAÇÕES E INFUSÕES"}
EXPLICIT_PAGE = re.compile(r"\bpáginas?\s+(\d+)\b", flags=re.IGNORECASE)
NUMBERED_NOTE = re.compile(r"^(?:\d+\. |(?:\d{1,2}:\d{2}) - |- |OBS:)")
PAGE_COUNTER = re.compile(r"\d{2}/96\Z")


@dataclass
class TextLine:
    text: str
    rect: fitz.Rect
    size: float
    color: int
    bold: bool
    runs: list[dict]

    @property
    def center(self) -> fitz.Point:
        return (self.rect.tl + self.rect.br) / 2


@dataclass
class PlacedBlock:
    rect: fitz.Rect
    data: dict


def source_text_blocks(page: fitz.Page) -> list[list[TextLine]]:
    options = fitz.TEXTFLAGS_DICT & ~fitz.TEXT_PRESERVE_IMAGES
    result = []
    for block in page.get_text("dict", flags=options)["blocks"]:
        lines = []
        for line in block.get("lines", []):
            spans = line["spans"]
            runs = [
                {"text": span["text"], "bold": True}
                if span["flags"] & fitz.TEXT_FONT_BOLD else {"text": span["text"]}
                for span in spans
            ]
            text = "".join(run["text"] for run in runs)
            if text.strip():
                before = spans[0]
                lines.append(TextLine(
                    text, fitz.Rect(line["bbox"]), before["size"], before["color"],
                    all(run.get("bold", False) for run in runs), runs,
                ))
        if lines:
            result.append(lines)
    return result


def bound(lines: list[TextLine]) -> fitz.Rect:
    rect = fitz.Rect(lines[0].rect)
    for line in lines[1:]:
        rect |= line.rect
    return rect


def text_block(lines: list[TextLine], kind: str, **metadata: str | int) -> PlacedBlock:
    content = [line.text for line in lines]
    result = {"kind": kind, "text": "\n".join(content), **metadata}
    if len(content) > 1:
        result["lines"] = content
    if kind != "heading" and metadata.get("role") != "category" and any(
        run.get("bold") for line in lines for run in line.runs
    ):
        result["runs"] = [line.runs for line in lines]
    return PlacedBlock(bound(lines), result)


def is_category(line: TextLine) -> bool:
    return 14 < line.size < 16 and line.color == 0x9E2636 and line.bold


def split_list_paragraphs(lines: list[TextLine]) -> list[list[TextLine]]:
    """Mantém cada item do modelo de evolução e das listas em bloco próprio."""
    parts: list[list[TextLine]] = [[]]
    for line in lines:
        if parts[-1] and NUMBERED_NOTE.match(line.text):
            parts.append([])
        parts[-1].append(line)
    return parts


def extract_tables(page: fitz.Page, lines: list[TextLine]) -> list[PlacedBlock]:
    tables = []
    for table in page.find_tables().tables:
        rows, headers = [], []
        for row_number, row in enumerate(table.rows):
            cells = []
            for area in row.cells:
                if area is None:
                    raise ValueError(f"Página {page.number + 1}: célula com geometria indefinida.")
                rect = fitz.Rect(area)
                cell = sorted((line for line in lines if line.center in rect),
                              key=lambda line: (line.rect.y0, line.rect.x0))
                if any(line.color == 0xFFFFFF for line in cell) and row_number not in headers:
                    headers.append(row_number)
                cells.append("\n".join(line.text for line in cell))
            rows.append(cells)
        if [[value.strip() for value in row] for row in rows] != table.extract():
            raise ValueError(f"Página {page.number + 1}: divergência no conteúdo de uma célula.")
        tables.append(PlacedBlock(fitz.Rect(table.bbox),
                                  {"kind": "table", "rows": rows, "headerRows": headers}))
    return tables


def extract_template(page: fitz.Page, lines: list[TextLine]) -> list[PlacedBlock]:
    labels, footer = lines[:-1], lines[-1]
    if not PAGE_COUNTER.fullmatch(footer.text):
        raise ValueError(f"Página {page.number + 1}: identificação de folha não encontrada.")
    rules = [
        drawing["rect"] for drawing in page.get_drawings()
        if drawing["type"] == "s" and drawing["rect"].width > 100
        and drawing["rect"].height < 0.01
    ]
    # A linha acima de 07:00 é um separador, fora das áreas de preenchimento.
    rules = [rule for rule in rules if not 145.7 < rule.y0 < 176]
    blank_lines = [
        sum(label.rect.y0 <= rule.y0 < next_line.rect.y0 for rule in rules)
        for label, next_line in zip(labels, lines[1:])
    ]
    if blank_lines != [1, 1, 3, 3, 3, 3, 3, 3, 3, 3]:
        raise ValueError(f"Página {page.number + 1}: linhas de formulário inesperadas.")
    return [
        PlacedBlock(bound(labels), {
            "kind": "table", "role": "template", "headerRows": [],
            "rows": [[label.text, ""] for label in labels], "blankLines": blank_lines,
        }),
        text_block([footer], "text", role="footer"),
    ]


def classify(
    lines: list[TextLine], number: int, category: str, section: str
) -> tuple[str, dict[str, str | int]]:
    line = lines[0]
    if is_category(line):
        return "text", {"role": "category"}
    if line.size >= 30 and line.bold:
        return "heading", {"level": 2, "role": "page-title"}
    if line.rect.y0 >= 765:
        if line.text.startswith("Fontes:"):
            return "reference", {"role": "sources"}
        return "text", {"role": "footer"}
    if line.bold and line.size > 21.5:
        return "heading", {"level": 3}
    if line.text.startswith(ALERT_PREFIXES) or section in ALERT_SECTIONS:
        return "alert", {}
    if 41 <= number <= 44:
        return "reference", {}
    if section in VALUE_SECTIONS or line.text.startswith("KDIGO:"):
        return "values", {}
    if section in PROCEDURE_SECTIONS or NUMBERED_NOTE.match(line.text):
        return "procedure", {}
    if category in CARE_CATEGORIES or section in CARE_SECTIONS:
        return "care", {}
    if line.color == 0x555B61:
        return "text", {"role": "note"}
    return "text", {}


def extract_blocks(
    page: fitz.Page, groups: list[list[TextLine]], category: str
) -> list[PlacedBlock]:
    number = page.number + 1
    lines = [line for group in groups for line in group]
    if number >= 47:
        return extract_template(page, lines)
    tables = extract_tables(page, lines)
    prose = []
    for group in groups:
        without_tables = [line for line in group if not any(line.center in table.rect for table in tables)]
        if without_tables:
            prose.extend(split_list_paragraphs(without_tables))
    section = ""
    placed = tables.copy()
    for group in sorted(prose, key=lambda value: (value[0].rect.y0, value[0].rect.x0)):
        kind, metadata = classify(group, number, category, section)
        if kind == "heading" and metadata.get("level") == 3:
            section = group[0].text
        placed.append(text_block(group, kind, **metadata))
    return sorted(placed, key=lambda value: (value.rect.y0, value.rect.x0))


def extract_links(page: fitz.Page, blocks: list[PlacedBlock], page_count: int) -> list[dict]:
    result = []
    for link in page.get_links():
        rect = fitz.Rect(link["from"])
        label = " ".join(page.get_textbox(rect).split())
        block = next((index for index, candidate in enumerate(blocks)
                      if candidate.rect.intersects(rect)), None)
        if link["kind"] == fitz.LINK_GOTO and 0 <= link["page"] < page_count:
            # Os links do índice cobrem a linha inteira do quadro. Usar a
            # primeira coluna vincula cada assunto ao destino do próprio PDF.
            table = blocks[block].data if block is not None else {}
            if table.get("kind") == "table":
                subject = next(row[0] for row in table["rows"][1:] if row[0] in label)
                label = subject
            result.append({"kind": "page", "page": link["page"] + 1, "label": label})
        elif link["kind"] == fitz.LINK_URI and urlsplit(link["uri"]).scheme in {"http", "https"}:
            result.append({"kind": "external", "href": link["uri"], "label": label})
        else:
            raise ValueError(f"Página {page.number + 1}: link do PDF sem suporte.")
        if not label or block is None:
            raise ValueError(f"Página {page.number + 1}: link sem associação ao texto do PDF.")
        result[-1]["block"] = block

    for index, block in enumerate(blocks):
        text = " ".join(block.data.get("text", "").split())
        for match in EXPLICIT_PAGE.finditer(text):
            destination = int(match.group(1))
            if not 1 <= destination <= page_count:
                raise ValueError(f"Página {page.number + 1}: remissão a página inexistente.")
            result.append({"kind": "page", "page": destination, "label": match.group(),
                           "block": index, "role": "related"})
    return result


def original_lines(text: str) -> Counter:
    return Counter(line for line in text.split("\n") if line.strip())


def visible_fields(blocks: list[dict]) -> list[str]:
    fields = []
    for block in blocks:
        if block["kind"] == "table":
            fields.extend(value for row in block["rows"] for value in row)
        else:
            fields.append(block["text"])
    return fields


def verify_text(page: fitz.Page, blocks: list[dict]) -> int:
    source = original_lines(page.get_text("text"))
    converted = original_lines("\n".join(visible_fields(blocks)))
    if converted != source:
        raise ValueError(
            f"Página {page.number + 1}: faltam {list((source-converted).elements())!r}; "
            f"sobram {list((converted-source).elements())!r}."
        )
    return source.total()


def build_document(document: fitz.Document, digest: str) -> tuple[dict, list[int]]:
    if len(document) != 96:
        raise ValueError(f"Esperadas 96 páginas, recebidas {len(document)}.")
    outline = document.get_toc()
    if [row[2] for row in outline] != list(range(1, 48)):
        raise ValueError("Os 47 destinos do índice do PDF mudaram.")
    chapters = [
        {"title": title, "start": start, "end": outline[index + 1][2] - 1
         if index + 1 < len(outline) else len(document)}
        for index, (_, title, start) in enumerate(outline)
    ]
    pages, coverage = [], []
    for page in document:
        number = page.number + 1
        if page.get_image_info() or list(page.annots() or []) or list(page.widgets() or []):
            raise ValueError(f"Página {number}: conteúdo não textual exige revisão editorial.")
        groups = source_text_blocks(page)
        title = chapters[min(number, 47) - 1]["title"]
        category = "Folhas de horários" if number >= 47 else (
            "Modelo básico de evolução" if number >= 45 else "Caderno de Bolso"
        )
        if is_category(groups[0][0]):
            category = groups[0][0].text
        placed = extract_blocks(page, groups, category)
        blocks = [block.data for block in placed]
        links = extract_links(page, placed, len(document))
        native = {"number": number, "title": title, "category": category,
                  "blocks": blocks, "links": links}
        if number >= 47:
            native["isTemplate"] = True
        coverage.append(verify_text(page, blocks))
        pages.append(native)
    return {
        "version": 1, "source": SOURCE_URL, "sourceSha256": digest,
        "pageCount": len(document), "pages": pages, "chapters": chapters,
    }, coverage


def audit_content(book: dict, coverage: list[int]) -> str:
    report = [
        "# Cobertura da versão nativa do Caderno de Bolso",
        "",
        "A fonte é o PDF digital original em `public/materiais/caderno-cti-adulto-digital.pdf`.",
        f"SHA-256 `{book['sourceSha256']}`.",
        "",
        "A conferência automatizada compara, página a página, todas as linhas extraídas do PDF",
        "com as linhas armazenadas no JSON, incluindo repetições, espaços internos, acentos,",
        "pontuação, unidades, alertas, fontes e rodapés. Também compara a associação e a ordem",
        "das células com as tabelas detectadas a partir dos quadros vetoriais originais.",
        "Os 45 blocos com ênfase tipográfica no corpo do texto preservam os trechos em negrito.",
        "",
        "O PDF tem 96 páginas, 47 destinos no índice, 12 links internos e 27 links externos.",
        "Foram transcritos 21 quadros do conteúdo e 50 folhas de horários.",
        "As cinco páginas com remissões no texto ganharam seis atalhos para os destinos indicados.",
        "O inventário das 96 páginas encontrou zero imagens incorporadas ou em linha e zero",
        "campos digitais. Os vetores são elementos editoriais, grades, realces e linhas das",
        "folhas de horário. As 50 folhas foram convertidas em quadros estáticos com as mesmas",
        "etiquetas, horários e quantidades de linhas em branco. A aparência editorial foi",
        "adaptada para o leitor nativo.",
        "",
        "As páginas 45 e 46 permanecem com a redação do PDF, inclusive a grafia original.",
        "O exemplo da página 46 fica disponível para leitura. Confirme a origem editorial",
        "do exemplo antes da publicação, pois ele apresenta um nome e uma idade.",
        "",
        "A conferência valida a fidelidade da transcrição e os destinos originais dos links.",
        "A validade clínica e a disponibilidade atual dos sites externos precisam de revisão",
        "institucional própria. Para conferir novamente com PyMuPDF 1.26.6 instalado, execute",
        "`python scripts/extract-caderno-native.py --check`.",
        "",
        "| Página no PDF | Capítulo | Linhas conferidas | Quadros | Links do PDF | Observação |",
        "| ---: | --- | ---: | ---: | ---: | --- |",
    ]
    for page, line_count in zip(book["pages"], coverage, strict=True):
        number = page["number"]
        grids = sum(block["kind"] == "table" for block in page["blocks"])
        links = sum(link.get("role") != "related" for link in page["links"])
        observation = {
            2: "Linha do modelo de evolução reposicionada conforme a grade visual do PDF.",
            45: "Modelo de evolução preservado como leitura.",
            46: "Conferir a origem editorial do exemplo com nome e idade.",
        }.get(number, "Folha estática, sem campos editáveis." if number >= 47 else "Sem divergência textual.")
        report.append(f"| {number} | {page['title']} | {line_count} | {grids} | {links} | {observation} |")
    return "\n".join(report) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Confere o JSON e o relatório sem arquivos novos.")
    args = parser.parse_args()
    digest = hashlib.sha256(SOURCE.read_bytes()).hexdigest()
    if digest != SOURCE_SHA:
        raise SystemExit("A edição do PDF mudou. Revise a extração antes de atualizar a versão nativa.")
    with fitz.open(SOURCE) as document:
        book, coverage = build_document(document, digest)
    outputs = {
        OUTPUT: json.dumps(book, ensure_ascii=False, indent=2) + "\n",
        AUDIT: audit_content(book, coverage),
    }
    for path, content in outputs.items():
        if args.check:
            if not path.is_file() or path.read_text(encoding="utf-8") != content:
                raise SystemExit(f"Conteúdo desatualizado: {path.relative_to(ROOT)}.")
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(content, encoding="utf-8")
    print(f"Caderno conferido: {len(coverage)} páginas e {sum(coverage)} linhas visíveis.")


if __name__ == "__main__":
    main()
