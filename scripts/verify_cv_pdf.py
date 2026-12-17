"""Extract the public CV text and check it before Download CV is enabled.

Usage: python3 -I scripts/verify_cv_pdf.py public/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf

Checks: required public facts are present, and no word whose SHA-256 is on the
private denylist (scripts/denylist.sha256). Figures are allowed in the CV: Ibrahim
approved keeping them. The website keeps personal metrics off.
The denylist holds hashes only, so private names never appear in the repository.
"""
import hashlib
import pathlib
import re
import sys

from pypdf import PdfReader

REQUIRED = [
    'IBRAHIM NAHYA', 'Software QA Engineer', 'Amman, Jordan', 'ISTQB', 'ibrahim.anahya@gmail.com',
    'Jul 2026 – Present', 'Oct 2025 – Jan 2026', 'The Hashemite University',
]


def denylist():
    p = pathlib.Path(__file__).with_name('denylist.sha256')
    return {ln.split()[0] for ln in p.read_text().splitlines() if ln.strip() and not ln.startswith('#')}


def check(text):
    problems = []
    flat = ' '.join(text.split())
    for r in REQUIRED:
        if r not in flat:
            problems.append(f'missing: {r}')
    hashes = denylist()
    for w in set(re.findall(r'[A-Za-z0-9]+', flat.lower())):
        if hashlib.sha256(w.encode()).hexdigest() in hashes:
            problems.append('denylisted word found (hash match)')
    return problems


if __name__ == '__main__':
    reader = PdfReader(sys.argv[1])
    text = '\n'.join(page.extract_text() or '' for page in reader.pages)
    issues = check(text)
    print(f'pages={len(reader.pages)} chars={len(text)}')
    if issues:
        print('\n'.join(issues))
        sys.exit(1)
    print('CV text verified: OK')
