#!/usr/bin/env python3
"""Importa a tabela de diluição da aba Página1 sem alterar o texto das células.

Dependência: openpyxl >= 3.1 (python -m pip install 'openpyxl>=3.1').

Uso: python scripts/import-diluicoes.py original.xlsx --source-url URL
Use --inspect para conferir a estrutura ou --check para validar o JSON gravado.
"""

from __future__ import annotations

import argparse
from collections import Counter
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import BadZipFile

from openpyxl import load_workbook
from openpyxl.cell.rich_text import CellRichText
from openpyxl.utils import get_column_letter


SHEET_NAME = "Página1"
RECORD_COUNT = 193
LAST_COLUMN = RECORD_COUNT + 1
FIELDS = (
    "name",
    "route",
    "reconstitution",
    "diluent",
    "infusion",
    "stability",
    "notes",
    "vesicantIrritant",
)
OUTPUT = Path(__file__).resolve().parents[1] / "src/features/knowledge/diluicoes.json"


def cell_text(cell) -> str | None:
    value = cell.value
    if value is None:
        return None
    if isinstance(value, CellRichText):
        return str(value)
    if isinstance(value, str) and cell.data_type in {"s", "inlineStr"}:
        return value
    raise ValueError(f"{cell.coordinate} tem tipo {cell.data_type!r}; esperava texto ou célula vazia.")


def populated(cell) -> bool:
    value = cell.value
    return value is not None and (not isinstance(value, str) or bool(value.strip()))


def inspect(sheet) -> None:
    names = [cell.coordinate for cell in sheet[1][1:] if populated(cell)]
    details = {
        "sheet": sheet.title,
        "usedRange": sheet.calculate_dimension(),
        "nameCount": len(names),
        "firstNameCell": names[0] if names else None,
        "lastNameCell": names[-1] if names else None,
        "rows": [
            {
                "caption": sheet.cell(row, 1).value,
                "nonempty": sum(cell.value is not None for cell in sheet[row][1:LAST_COLUMN]),
                "styles": dict(Counter(cell.style_id for cell in sheet[row] if cell.value is not None)),
            }
            for row in range(1, len(FIELDS) + 1)
        ],
        "comments": [cell.coordinate for row in sheet.rows for cell in row if cell.comment],
        "mergedRanges": [str(cell_range) for cell_range in sheet.merged_cells.ranges],
        "conditionalFormatting": [str(rule.sqref) for rule in sheet.conditional_formatting],
    }
    print(json.dumps(details, ensure_ascii=False, indent=2, default=str))


def validate_layout(sheet) -> None:
    captions = [sheet.cell(row, 1) for row in range(1, len(FIELDS) + 1)]
    if missing := [cell.coordinate for cell in captions if not populated(cell)]:
        raise ValueError(f"Rótulos de campo vazios em {', '.join(missing)}.")
    names = [cell for cell in sheet[1][1:] if populated(cell)]
    expected_columns = list(range(2, LAST_COLUMN + 1))
    if [cell.column for cell in names] != expected_columns:
        found = f"{names[0].coordinate} a {names[-1].coordinate}" if names else "nenhum intervalo"
        raise ValueError(
            f"Esperava {RECORD_COUNT} medicamentos consecutivos em B1:GL1. "
            f"Encontrei {len(names)} em {found}. B:GJ comporta apenas 191 colunas."
        )
    outside = [
        cell.coordinate
        for row in sheet.rows
        for cell in row
        if (cell.row > len(FIELDS) or cell.column > LAST_COLUMN) and cell.value is not None
    ]
    if outside:
        raise ValueError(f"Há dados fora de A1:GL8 em {', '.join(outside)}.")


def validate_json(path: Path, sheet, metadata: dict) -> None:
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict) or set(data) != {"source", "records"}:
        raise ValueError("Esperava `source` e `records` no JSON.")
    if data["source"] != metadata:
        raise ValueError("Os metadados do JSON divergem da fonte.")
    records = data["records"]
    if not isinstance(records, list) or len(records) != RECORD_COUNT:
        raise ValueError(f"Esperava {RECORD_COUNT} registros no JSON.")
    keys = {"column", *FIELDS}
    for column, record in enumerate(records, start=2):
        letter = get_column_letter(column)
        if not isinstance(record, dict) or set(record) != keys or record["column"] != letter:
            raise ValueError(f"Registro ausente, fora de ordem ou com campos inesperados na coluna {letter}.")
    for row, field in enumerate(FIELDS, start=1):
        for column, record in enumerate(records, start=2):
            cell = sheet.cell(row, column)
            if record[field] != cell_text(cell):
                raise ValueError(f"O conteúdo de {cell.coordinate} diverge do JSON.")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="arquivo XLSX exportado da fonte")
    parser.add_argument("--source-url", help="URL da planilha original")
    parser.add_argument("--output", type=Path, default=OUTPUT, help="arquivo JSON")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--inspect", action="store_true", help="lista contagem, rótulos e formatações da aba")
    mode.add_argument("--check", action="store_true", help="compara cada posição da fonte com o JSON")
    args = parser.parse_args()

    if not args.inspect and not args.source_url:
        parser.error("informe --source-url para registrar ou conferir a procedência do arquivo")
    try:
        original = args.source.read_bytes()
        with BytesIO(original) as buffer:
            workbook = load_workbook(buffer, rich_text=True)
        if SHEET_NAME not in workbook.sheetnames:
            raise ValueError(f"A aba {SHEET_NAME!r} não foi encontrada.")
        sheet = workbook[SHEET_NAME]
        if args.inspect:
            inspect(sheet)
            return

        validate_layout(sheet)
        metadata = {
            "file": args.source.name,
            "sheet": SHEET_NAME,
            "url": args.source_url,
            "sha256": sha256(original).hexdigest(),
            "rows": [cell_text(sheet.cell(row, 1)) for row in range(1, len(FIELDS) + 1)],
        }
        if not args.check:
            if args.output.resolve() == args.source.resolve():
                raise ValueError("O destino JSON não pode sobrescrever o arquivo XLSX de origem.")
            records = [
                {
                    "column": get_column_letter(column),
                    **{
                        field: cell_text(sheet.cell(row, column))
                        for row, field in enumerate(FIELDS, start=1)
                    },
                }
                for column in range(2, LAST_COLUMN + 1)
            ]
            data = {"source": metadata, "records": records}
            args.output.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        validate_json(args.output, sheet, metadata)
        print(f"{RECORD_COUNT} registros e {RECORD_COUNT * len(FIELDS)} células conferidos em {args.output}.")
    except (BadZipFile, OSError, ValueError) as error:
        parser.exit(1, f"Erro: {error}\n")


if __name__ == "__main__":
    main()
