"""Render the supplied PDF for the browser preview without editing the original."""
from pathlib import Path
import fitz
with fitz.open('Ha-My-CV.pdf') as pdf:
    if len(pdf)!=1:
        raise ValueError('This preview expects a single-page CV')
    pdf[0].get_pixmap(matrix=fitz.Matrix(3,3),alpha=False).save('src/cv-preview.png')
