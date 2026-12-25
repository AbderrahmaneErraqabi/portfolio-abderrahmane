"""Render the first page of verified certificate PDFs as website previews.

Run from the repository root with:
    python scripts/render-certificate-previews.py
Requires PyMuPDF and Pillow (`pip install PyMuPDF Pillow`).
"""

from pathlib import Path

import fitz
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "private" / "certificates"
DESTINATION = ROOT / "public" / "certificate-previews"

FILES = {
    "Certification grover.pdf": "grover.webp",
    "Cloud Computing Security.pdf": "cloud-computing-security.webp",
    "Attestations - SIMDUT 2015.pdf": "whmis-2015.webp",
    "PolyMTL - Protections respiratoires - Abderrahmane Er-Raqabi - 2025-09-24.pdf": "respiratory-protection.webp",
}


def main() -> None:
    DESTINATION.mkdir(parents=True, exist_ok=True)
    for source_name, output_name in FILES.items():
        document = fitz.open(SOURCE / source_name)
        page = document.load_page(0)
        pixmap = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
        image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
        image.save(DESTINATION / output_name, quality=90, method=6)
        document.close()


if __name__ == "__main__":
    main()
