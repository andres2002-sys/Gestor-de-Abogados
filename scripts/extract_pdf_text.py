from PyPDF2 import PdfReader
import sys
import os

pdf_path = r"c:\Users\andre\OneDrive\Desktop\abogados\proyecto abogados.pdf"
out_path = r"c:\Users\andre\OneDrive\Desktop\abogados\proyecto_abogados_extracted.txt"

if not os.path.exists(pdf_path):
    print(f"ERROR: PDF not found at {pdf_path}")
    sys.exit(1)

reader = PdfReader(pdf_path)
text_parts = []
for i, page in enumerate(reader.pages):
    try:
        page_text = page.extract_text() or ""
    except Exception as e:
        page_text = f"[Error extracting page {i}: {e}]"
    text_parts.append(f"\n\n--- Page {i+1} ---\n\n" + page_text)

all_text = "\n".join(text_parts)
with open(out_path, "w", encoding="utf-8") as f:
    f.write(all_text)

print(f"Extracted text written to: {out_path}")
