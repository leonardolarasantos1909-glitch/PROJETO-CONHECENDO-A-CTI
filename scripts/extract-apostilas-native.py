#!/usr/bin/env python3
"""Gera a leitura nativa das cinco apostilas já públicas no aplicativo.

Execute com PyMuPDF e Pillow instalados. Use --check para conferir a reprodução
do conteúdo, dos recursos de imagem e do relatório sem escrever arquivos.
"""
from __future__ import annotations

import argparse
from collections import Counter
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import runpy
from urllib.parse import urlsplit

import fitz
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUTPUT = PUBLIC / "apostilas/nativo"
REPORT = ROOT / "docs/APOSTILAS-NATIVAS-COBERTURA.md"
SOURCE = PUBLIC / "materiais/apostilas/integridade.json"

shared = runpy.run_path(str(ROOT / "scripts/extract-caderno-native.py"))
source_text_blocks = shared["source_text_blocks"]
text_block = shared["text_block"]
placed = shared["PlacedBlock"]


def table_blocks(page, groups):
    """Só promove uma grade a tabela se as células reproduzem as linhas da fonte."""
    lines = [line for group in groups for line in group]
    result = []
    consumed = set()
    for table in page.find_tables().tables:
        if table.col_count < 2 or table.row_count < 2:
            continue
        rows, indices = [], set()
        for row in table.rows:
            cells = []
            for area in row.cells:
                inside = [
                    (index, line) for index, line in enumerate(lines)
                    if area is not None and line.center in fitz.Rect(area)
                ]
                indices.update(index for index, _ in inside)
                cells.append("\n".join(line.text for _, line in sorted(inside, key=lambda item: (item[1].rect.y0, item[1].rect.x0))))
            rows.append(cells)
        originals = [[(cell or "").strip() for cell in row] for row in table.extract()]
        if consumed & indices or [[cell.strip() for cell in row] for row in rows] != originals:
            continue
        heading = [0] if all(cell.strip() for cell in rows[0]) else []
        result.append(placed(fitz.Rect(table.bbox), {"kind": "table", "rows": rows, "headerRows": heading}))
        consumed.update(indices)
    return result, {id(lines[index]) for index in consumed}


def convert_image(doc, page, info, name, outputs):
    # The asset is the embedded illustration only. Preserve placement and
    # orientation if the PDF rotated or mirrored the embedded resource.
    bbox = fitz.Rect(info["bbox"])
    matrix = fitz.Matrix(*info["transform"])
    resource = doc.extract_image(info["xref"]) if info["xref"] else None
    if not resource or abs(matrix.b) > 0.01 or abs(matrix.c) > 0.01 or matrix.a <= 0 or matrix.d <= 0:
        pix = page.get_pixmap(matrix=fitz.Matrix(2.5, 2.5), clip=bbox, annots=False)
        image = Image.open(BytesIO(pix.tobytes("png")))
    else:
        image = Image.open(BytesIO(resource["image"]))
        if resource.get("smask"):
            alpha = Image.open(BytesIO(doc.extract_image(resource["smask"])["image"])).convert("L")
            image = image.convert("RGBA")
            image.putalpha(alpha)
    image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
    image.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
    encoded = BytesIO()
    image.save(encoded, format="WEBP", quality=90, method=5)
    data = encoded.getvalue()
    path = OUTPUT / "imagens" / name
    outputs[path] = data
    return placed(bbox, {
        "kind": "figure", "src": "/" + path.relative_to(PUBLIC).as_posix(),
        "alt": f"Ilustração da apostila na página {page.number + 1}",
        "sha256": sha256(data).hexdigest(),
    })


def convert_page(doc, page, book, outputs):
    groups = source_text_blocks(page)
    blocks, consumed = table_blocks(page, groups)
    source_lines = [line.text for group in groups for line in group]
    visible_groups = [[line for line in group if id(line) not in consumed] for group in groups]
    visible_groups = [group for group in visible_groups if group]
    candidates = [
        group for group in visible_groups
        if group[0].rect.y0 < 210 and group[0].size >= 11 and group[0].bold
    ]
    title_group = min(candidates, key=lambda group: (group[0].rect.y0, group[0].rect.x0)) if candidates else None
    title = " ".join(line.text.strip() for line in title_group) if title_group else ("Capa" if page.number == 0 else f"Página {page.number + 1}")
    for group in visible_groups:
        first = group[0]
        if group is title_group:
            blocks.append(text_block(group, "heading", role="page-title", level=2))
        elif first.rect.y0 >= page.rect.height - 48:
            blocks.append(text_block(group, "text", role="footer"))
        elif first.text.strip().upper().startswith(("ATENÇÃO", "AVISO", "ALERTA", "SEGURANÇA:")):
            blocks.append(text_block(group, "alert"))
        elif first.bold and first.size >= 10 and len(group) <= 2:
            blocks.append(text_block(group, "heading", level=3))
        else:
            blocks.append(text_block(group, "text"))
    images = page.get_image_info(xrefs=True)
    for index, image in enumerate(images, 1):
        name = f"{book['id']}-{page.number + 1:02}-{index}.webp"
        blocks.append(convert_image(doc, page, image, name, outputs))
    blocks.sort(key=lambda block: (round(block.rect.y0), block.rect.x0))
    rendered = [
        line for block in blocks for line in (
            block.data["text"].split("\n") if "text" in block.data else
            [line for row in block.data.get("rows", []) for cell in row if cell for line in cell.split("\n")]
        )
    ]
    if Counter(source_lines) != Counter(rendered):
        raise ValueError(f"{book['id']}, página {page.number + 1}: linhas alteradas na extração.")

    links, inert = [], 0
    for link in page.get_links():
        rect = fitz.Rect(link["from"])
        label = " ".join(page.get_textbox(rect).split())
        destination = link.get("uri", "")
        if link["kind"] == fitz.LINK_URI and urlsplit(destination).scheme in ("https", "http") and urlsplit(destination).hostname:
            links.append({"kind": "external", "href": destination, "label": label or destination})
        elif link["kind"] == fitz.LINK_GOTO and 0 <= link["page"] < len(doc):
            links.append({"kind": "page", "page": link["page"] + 1, "label": label or f"Página {link['page'] + 1}"})
        else:
            inert += 1
    return ({
        "number": page.number + 1, "title": title, "category": book["title"],
        "blocks": [block.data for block in blocks], "links": links,
    }, (len(source_lines), len(images), sum(block.data["kind"] == "table" for block in blocks), len(links), inert))


def build():
    outputs, rows, totals = {}, [], Counter()
    for book in json.loads(SOURCE.read_text(encoding="utf-8"))["materials"]:
        data = (PUBLIC / book["href"].lstrip("/")).read_bytes()
        if sha256(data).hexdigest() != book["sha256"]:
            raise ValueError(f"PDF divergente do inventário: {book['id']}")
        with fitz.open(stream=data) as doc:
            pages, audits = zip(*(convert_page(doc, page, book, outputs) for page in doc), strict=True)
        if len(pages) != book["pages"]:
            raise ValueError(f"Paginação divergente: {book['id']}")
        source = {
            "version": 1, "source": book["href"], "sourceSha256": book["sha256"], "pageCount": len(pages),
            "pages": pages, "chapters": [{"title": p["title"], "start": p["number"], "end": p["number"]} for p in pages],
        }
        outputs[OUTPUT / f"{book['id']}.json"] = (json.dumps(source, ensure_ascii=False, indent=2) + "\n").encode()
        rows.extend([f"### {book['title']}", "", "| Página | Linhas | Ilustrações | Tabelas | Links navegáveis |", "| ---: | ---: | ---: | ---: | ---: |"])
        for number, (lines, images, tables, links, inert) in enumerate(audits, 1):
            totals.update(pages=1, lines=lines, images=images, tables=tables, links=links, inert=inert)
            rows.append(f"| {number} | {lines} | {images} | {tables} | {links} |")
        rows.append("")
    summary = [
        "# Cobertura das apostilas nativas", "",
        f"As cinco edições públicas do repositório somam {totals['pages']} páginas. "
        f"A transcrição conferiu {totals['lines']} linhas, {totals['tables']} tabelas, "
        f"{totals['images']} ilustrações e {totals['links']} links navegáveis.",
        "",
        "Cada leitura aponta para a página correspondente no PDF do acervo. Os PDFs",
        "foram conferidos contra o SHA-256 do inventário antes da extração.",
        "Os mapas mentais e as capas foram preservados como ilustrações ampliáveis.",
        "Sua tipografia rasterizada continua dentro das figuras e requer conferência",
        "visual. A busca cobre a camada textual extraída. A revisão clínica permanece pendente.",
        f"{totals['inert']} anotação de arquivo inerte ficou apenas como texto da fonte.",
        "",
    ]
    outputs[REPORT] = ("\n".join(summary + rows).rstrip("\n") + "\n").encode()
    return outputs, totals


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    outputs, totals = build()
    for path, data in outputs.items():
        if args.check:
            if not path.is_file() or path.read_bytes() != data:
                raise SystemExit(f"Artefato divergente: {path.relative_to(ROOT)}")
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
    print(f"Apostilas: {dict(totals)}")
