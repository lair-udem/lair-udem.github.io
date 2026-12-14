# LAIR website — instructions for AI assistants

This is the website of LAIR (Laboratory for Architecture, Informatics and Robotics, Université de Montréal).
It is a static site built with Hugo. Content is Markdown files and images; there is no database.
The site is bilingual: **every page exists in English (`index.en.md`) and French (`index.fr.md`).**

Read `docs/content-guide.md` before adding or changing content. It is the reference for folder names,
front matter fields, images and translations. Follow it exactly so the site stays consistent.

## Typical request: "add this news / project from the inbox"

1. Look in `inbox/` for the material (text notes, photos, links). Treat it as raw material from the lab.
2. Decide the content type (news, project, tool, team member, publication) with `docs/content-guide.md`.
3. Create the page bundle folder with the naming rule from the guide. Copy an example from `archetypes/`.
4. Write `index.en.md` and `index.fr.md`. If the lab only gave one language, draft the other one and tell
   the user it is a draft translation to check. Keep their facts, names and numbers exactly as given.
5. Prepare images with `python scripts/images.py <files...> --to <bundle folder>` (resizes to max 2400 px,
   renames to lowercase). Use `cover.jpg` for the main image; put gallery images in `gallery/`.
6. Run `python scripts/check.py`, then `hugo server` and give the user the local link to review.
7. Only after the user approves: commit with a short message and push (see "Publishing").
8. Move the used inbox files to `inbox/done/` (they are not committed; inbox is git-ignored).

## Rules

- Never delete or rewrite existing content unless the user asks. Prefer small, targeted edits.
- Never invent facts, dates, names, funding amounts or quotes. Ask when something is missing.
- Keep URLs stable: do not rename existing `slug:` values or bundle folders (old links depend on them).
- Do not edit `layouts/`, `assets/` or `hugo.toml` for a content request. Design changes are separate requests.
- Images: no files over 2400 px or ~1.5 MB in the repo. Never commit RAW, PSD, video files or PDFs over 10 MB
  (link to them instead).
- Write plainly. Titles in sentence case. French uses proper accents and typographic apostrophes (’).
- Dates are `YYYY-MM-DD`.
- For side-by-side layouts use the `row` / `col` shortcodes, for image grids a list of images, as described
  in the content guide. Never paste raw HTML from other sites (it can break the layout on phones).
- After a change, check the page at phone width (about 375 px) as well as desktop: nothing may overflow
  sideways and text must stay readable.

## Commands

- Preview: `hugo server` then open http://localhost:1313/
- Build (as GitHub does): `hugo --gc --minify`
- Content check: `python scripts/check.py`

## Publishing

Pushing to the `main` branch on GitHub (`lair-udem/lair-udem.github.io`) builds and publishes the site
automatically in about a minute (`.github/workflows/deploy.yml`). Check the Actions tab if it fails.
The same workflow commits a copy built for https://lair.umontreal.ca/ to the `cpanel` branch; the user pulls it
into the cPanel hosting with Git Version Control (`docs/deploy-cpanel.md`). Never edit the `cpanel` branch by hand.
`public_html` on cPanel also holds `fac/` and `reply/`, which are not part of this repository: never delete them.
