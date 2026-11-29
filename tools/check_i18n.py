#!/usr/bin/env python3
"""Contrôle de cohérence i18n du site — à lancer avant livraison."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1] / "site"  # web/site
issues = []

def read(name):
    return (ROOT / name).read_text(encoding="utf-8")

def check_absent(name, needles):
    text = read(name)
    for needle in needles:
        if needle in text:
            issues.append(name + " : terme interdit -> " + needle)

def check_present(name, needles):
    text = read(name)
    for needle in needles:
        if needle not in text:
            issues.append(name + " : terme attendu absent -> " + needle)

# English pages: no French/Chinese leftovers
for name in ["en.html", "en-business.html"]:
    check_absent(name, [
        "Dossier PDF", "PDF dossier", "中文完整版",
        "Présentation", "scénario", "contractuel",
        "Plateforme de coopération"
    ])
    check_present(name, ["PDF (FR)", "Guided tour · 3 min", "Present"])

# Arabic pages: approved terminology
for name in ["ar.html", "ar-business.html"]:
    check_absent(name, [
        "وظائف مباشرة وغير مباشرة",
        "وظيفة مباشرة وغير مباشرة",
        "تطبيق فائق",
        "درج الأعمال",
        "Dossier PDF", "PDF dossier",
        "Présentation", "scénario", "contractuel",
        "النسخة الكاملة بالصينية"
    ])
    check_present(name, ["وظائف مباشرة ووظائف المنظومة", "ملف PDF (FR)"])

# Cinematic packs: approved terms
cinema_i18n = "assets/js/cinema-i18n.js"
check_absent(cinema_i18n, [
    "وظائف مباشرة وغير مباشرة",
    "تطبيق فائق",
    "Dossier PDF", "PDF dossier",
    "no confirming amounts"
])
check_present(cinema_i18n, [
    "وظائف مباشرة ووظائف المنظومة",
    "تطبيق شامل",
    "PDF (FR)",
    "Without any major upfront budget"
])

# French header: no language label and bare select
index_html = read("index.html")
if "lang-label" in index_html or "LANGUE" in index_html:
    issues.append("index.html : label LANGUE encore présent")
if 'id="btn-lang"' not in index_html:
    issues.append("index.html : sélecteur #btn-lang absent")

# Headers EN/AR: five button families
for name in ["en.html", "en-business.html"]:
    text = read(name)
    for needle in ["Guided tour", "Present", "PDF (FR)", ">Full<"]:
        if needle not in text:
            issues.append(name + " : bouton header manquant -> " + needle)
for name in ["ar.html", "ar-business.html"]:
    text = read(name)
    for needle in ["جولة إرشادية", "عرض", "ملف PDF (FR)", ">كامل<"]:
        if needle not in text:
            issues.append(name + " : bouton header manquant -> " + needle)

# Key figures: four language editions
check_present("en.html", ["2.5 M", "150–220 M", "2.8 M", "30–40 k"])
check_present("ar.html", ["2.5 مليون", "150–220 مليون", "2.8 مليون", "30–40 ألف"])
check_present("en.html", ["30–50", "90–140", "30–40"])
check_present("ar.html", ["30–50", "90–140", "30–40"])

# Link targets referenced by new header actions
for path in [
    "cinema.html", "en.html", "ar.html",
    "en-business.html", "ar-business.html",
    "dossier_FR.pdf", "assets/css/summary.css",
    "assets/js/summary-actions.js", "assets/js/cinema-i18n.js"
]:
    if not (ROOT / path).is_file():
        issues.append("fichier manquant -> " + path)

if issues:
    print("FAIL")
    for issue in issues:
        print(" -", issue)
    sys.exit(1)

print("PASS — cohérence i18n, headers et chiffres clés OK")
