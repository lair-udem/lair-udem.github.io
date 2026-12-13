"""Content check for the LAIR site (standard library only).

usage: python scripts/check.py
Checks every page bundle: both languages present, required fields, referenced images exist, image sizes,
date format, unique slugs. Exits with an error code if something must be fixed.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(ROOT, "content")
REQUIRED = {
    "news": ["title", "date", "slug"],
    "projects": ["title", "date", "slug", "category", "cover"],
    "team": ["title"],
    "tools": ["title"],
}
errors, warnings = [], []

def front_matter(path):
    text = open(path, encoding="utf8").read()
    m = re.match(r"^---\n(.*?)\n---\n?(.*)$", text, re.S)
    if not m:
        errors.append(f"{rel(path)}: missing front matter (--- block at the top)")
        return {}, ""
    fm = {}
    for line in m.group(1).splitlines():
        mm = re.match(r"^([A-Za-z_]+):\s*(.*)$", line)
        if mm:
            fm[mm.group(1)] = mm.group(2).strip().strip("'\"")
    return fm, m.group(2)

def rel(p):
    return os.path.relpath(p, ROOT).replace("\\", "/")

slugs = {}
for dirpath, dirs, files in os.walk(CONTENT):
    langs = {f.split(".")[1] for f in files if re.match(r"^(index|_index)\.(en|fr)\.md$", f)}
    if not langs:
        continue
    section = rel(dirpath).split("/")[1] if rel(dirpath).count("/") >= 1 else ""
    is_branch = any(f.startswith("_index") for f in files)
    if langs != {"en", "fr"}:
        errors.append(f"{rel(dirpath)}: missing language file(s): {sorted({'en', 'fr'} - langs)}")
    for f in files:
        if not re.match(r"^(index|_index)\.(en|fr)\.md$", f):
            if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
                size = os.path.getsize(os.path.join(dirpath, f))
                if size > 2_000_000:
                    warnings.append(f"{rel(os.path.join(dirpath, f))}: {size // 1024} KB, run scripts/images.py on it")
                if re.search(r"[A-Z\s]", f):
                    warnings.append(f"{rel(os.path.join(dirpath, f))}: use lowercase names without spaces")
            continue
        path = os.path.join(dirpath, f)
        lang = f.split(".")[1]
        fm, body = front_matter(path)
        if is_branch:
            continue
        for k in REQUIRED.get(section, ["title"]):
            if not fm.get(k) and not (section == "team" and "open-positions" in dirpath):
                errors.append(f"{rel(path)}: missing '{k}'")
        if "date" in fm and fm["date"] and not re.match(r"^\d{4}-\d{2}-\d{2}", fm["date"]):
            errors.append(f"{rel(path)}: date must be YYYY-MM-DD, got '{fm['date']}'")
        for k in ("cover", "photo"):
            if fm.get(k) and not os.path.exists(os.path.join(dirpath, fm[k])):
                errors.append(f"{rel(path)}: {k} '{fm[k]}' not found in the folder")
        if section == "projects" and fm.get("category") and fm["category"] not in ("pavilion", "object"):
            warnings.append(f"{rel(path)}: new category '{fm['category']}': add its label to i18n/en.yaml and i18n/fr.yaml")
        for img in re.findall(r"!\[[^\]]*\]\(([^)\s]+)", body):
            if not img.startswith(("http", "/")) and not os.path.exists(os.path.join(dirpath, img)):
                errors.append(f"{rel(path)}: image '{img}' not found in the folder")
        if fm.get("slug"):
            key = (section, lang, fm["slug"])
            if key in slugs:
                errors.append(f"{rel(path)}: slug '{fm['slug']}' already used by {slugs[key]}")
            slugs[key] = rel(path)

# publications
pub = os.path.join(ROOT, "data", "publications.yaml")
if os.path.exists(pub):
    text = open(pub, encoding="utf8").read()
    for m in re.finditer(r"^\s*image:\s*(\S+)", text, re.M):
        if not os.path.exists(os.path.join(ROOT, "assets", m.group(1))):
            errors.append(f"data/publications.yaml: image '{m.group(1)}' not found in assets/")
    n_title = len(re.findall(r"^- title:", text, re.M))
    n_year = len(re.findall(r"^\s+year:", text, re.M))
    if n_year < n_title:
        warnings.append(f"data/publications.yaml: {n_title - n_year} publication(s) without a year")

for w in warnings:
    print("warning:", w)
for e in errors:
    print("ERROR:  ", e)
print(f"\n{len(errors)} error(s), {len(warnings)} warning(s)")
sys.exit(1 if errors else 0)
