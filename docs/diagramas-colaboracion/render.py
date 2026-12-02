#!/usr/bin/env python3
"""Renderiza los .puml de esta carpeta a SVG y PNG usando el servidor de PlantUML.

Uso:
    python3 render.py                 # renderiza todos los .puml
    python3 render.py CU3-*.puml      # renderiza solo los archivos indicados

Requiere conexión a internet (https://www.plantuml.com/plantuml).
También puedes abrir los .puml con la extensión PlantUML de VS Code o IntelliJ.
"""

from __future__ import annotations

import pathlib
import re
import sys
import urllib.request
import zlib

BASE_URL = "https://www.plantuml.com/plantuml"
USER_AGENT = "Mozilla/5.0 (compatible; ClinicaOdontologica-Docs/1.0)"
ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_"


def encode6bit(value: int) -> str:
    if value < 10:
        return chr(48 + value)
    value -= 10
    if value < 26:
        return chr(65 + value)
    value -= 26
    if value < 26:
        return chr(97 + value)
    value -= 26
    if value == 0:
        return "-"
    if value == 1:
        return "_"
    return "?"


def plantuml_encode(data: bytes) -> str:
    compressor = zlib.compressobj(9, zlib.DEFLATED, -15)
    compressed = compressor.compress(data) + compressor.flush()
    output: list[str] = []

    for index in range(0, len(compressed), 3):
        first = compressed[index]
        second = compressed[index + 1] if index + 1 < len(compressed) else 0
        third = compressed[index + 2] if index + 2 < len(compressed) else 0

        output.append(encode6bit(first >> 2))
        output.append(encode6bit(((first & 0x3) << 4) | (second >> 4)))
        output.append(encode6bit(((second & 0xF) << 2) | (third >> 6)))
        output.append(encode6bit(third & 0x3F))

    return "".join(output)


def render(source: pathlib.Path) -> None:
    encoded = plantuml_encode(source.read_bytes())

    for fmt in ("svg", "png"):
        url = f"{BASE_URL}/{fmt}/{encoded}"
        request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})

        with urllib.request.urlopen(request, timeout=60) as response:
            content = response.read()

        destination = source.with_suffix(f".{fmt}")
        destination.write_bytes(content)
        print(f"{destination.relative_to(source.parent.parent.parent)}")


def main() -> None:
    folder = pathlib.Path(__file__).resolve().parent
    patterns = sys.argv[1:] or ["*.puml"]

    files: list[pathlib.Path] = []
    for pattern in patterns:
        files.extend(sorted(folder.glob(pattern)))

    if not files:
        raise SystemExit("No se encontraron archivos .puml para renderizar.")

    for source in dict.fromkeys(files):
        render(source)


if __name__ == "__main__":
    main()
