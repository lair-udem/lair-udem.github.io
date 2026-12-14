# LAIR website — content guide

Everything visible on the site lives in `content/` (pages) and `data/publications.yaml` (publications).
Each item is a **folder** ("page bundle") holding its text in both languages and its images:

```
content/
  _index.en.md / _index.fr.md     Home page intro text
  news/
    2026-12-01-short-english-slug/
      index.en.md                 English text
      index.fr.md                 French text
      cover.jpg                   main image (cards, top of page, social sharing)
      other-image.jpg             images used inside the text
  projects/
    project-name/
      index.en.md, index.fr.md
      cover.jpg                   main image (hero, cards)
      gallery/                    photo gallery, shown in file-name order
        01-xxx.jpg, 02-xxx.jpg ...
  tools/tool-name/                software tools (Ivy, PolyFrame, Tetra)
  team/person-name/               one folder per person, plus open-positions/
  about/                          About page
  publications/                   only the page title; the list is data/publications.yaml
data/publications.yaml            all publications
```

Folder names: lowercase, words joined by `-`, no accents (`noeudal`, `dualr-pavilion`).
News folders start with the date: `2026-12-01-robot-cell-inauguration`.

---

## News item

`content/news/YYYY-MM-DD-short-slug/index.en.md`

```yaml
---
title: Cnidaria pavilion presented at ACADIA 2024
date: 2024-11-15
slug: cnidaria-acadia-2024        # the URL: /en/news/cnidaria-acadia-2024/
summary: One or two sentences shown in news lists and search results.
cover: cover.jpg                  # optional but recommended
projects: [cnidaria-pavilion]     # optional: project folder names this news is about
videos: [youtube:VIDEO_ID]        # optional: youtube:ID or vimeo:ID
---

Body text in Markdown. Links: [text](https://...). Images in the folder: ![Alt text](photo.jpg "Optional caption")
```

The French file is the same with French text and a French `slug` (e.g. `slug: cnidaria-acadia-2024-fr` or a
French phrase). `date`, `cover`, `projects`, `videos` stay identical.

News appear automatically: newest three on the home page, all on the News page, in the RSS feed, and on the
pages of the projects listed in `projects:`.

## Project

`content/projects/project-name/index.en.md`

```yaml
---
title: NœudAL Pavilion
subtitle: Annual research pavilion 2022    # short line under the title
date: 2022-11-07                           # used for ordering (newest first) and the year shown
slug: noeudal                              # URL: /en/portfolio/noeudal/
category: pavilion                         # pavilion | object  (filters on the Projects page)
featured: true                             # optional: show in the home page slideshow
weight: 1                                  # optional: order in the slideshow (1 = first)
cover: cover.jpg
videos:                                    # optional
  - youtube:qgETsadcTOA
  - vimeo:518716092
---

Description, credits, team, sponsors... in Markdown.
```

Gallery: put images in `gallery/`, named with a number prefix to control order: `01-site.jpg`, `02-assembly.jpg`.
To embed an interactive app or external page in the text: `{{< embed src="https://..." ratio="16/9" >}}`
YouTube / Vimeo inside text: `{{< youtube ID >}}`, `{{< vimeo ID >}}`.

### Layout inside the text

Text runs across the page. Three tools reproduce the layouts of the old site; they work in every page type
and adapt to phones and tablets automatically (columns stack, image grids go to two per row):

**Side-by-side columns** (e.g. description + team credits). `w` is the width in twelfths; widths in a row add up to 12:

```
{{< row >}}
{{% col w="8" %}}
Main description...
{{% /col %}}
{{% col w="4" %}}
![Project logo](logo.png)

**Team**\
Name One\
Name Two
{{% /col %}}
{{< /row >}}
```

**Image grid**: a list made only of images shows as a grid (3 per row on desktop):

```
- ![Form finding](01-formfinding.png)
- ![Curvature analysis](02-curvature.png)
- ![Remeshing](03-remesh.png)
```

**Collapsible section** (used on the About page):

```
{{% details title="Thin sheet architectural structures" %}}
Text...
{{% /details %}}
```

Transparent PNG images (diagrams, logos) keep their transparency; save them as PNG, not JPEG.

A new category (e.g. `installation`) works automatically; add its label to `i18n/en.yaml` and `i18n/fr.yaml`.
To change which projects appear in the home slideshow, set or remove `featured: true` (in both languages).

## Team member

`content/team/first-last/index.en.md`

```yaml
---
title: Szende Szentesi, PhD
role: Research Associate          # French file: the French role
photo: photo.jpg                  # square-ish portrait in the folder
weight: 2                         # order on the Team page (director = 1)
email: name@umontreal.ca          # optional
---

Optional biography. If there is text here, the person gets their own page and their card links to it.
```

To remove someone who left: delete their folder (or ask the site maintainer to add an "alumni" section).
Open positions: edit `content/team/open-positions/index.*.md`. If there are none, write a sentence saying so.

## Tool

`content/tools/tool-name/` with `index.en.md`, `index.fr.md`, `cover.png` (logo). Same fields as a page:
`title`, `cover`, optional `videos`. Publications with `related: [tool-name]` are listed on the tool page.

## Publication

Add an entry at the right place (newest first) in `data/publications.yaml`. Only `title`, `authors`, `year`
are required:

```yaml
- title: Ultralight folded aluminium nodes for bespoke geometries. The NœudAL Pavilion
  authors: Andrei Nejur
  year: 2023
  type: conference                          # journal | conference | chapter | book
  venue: ACADIA 2023 Habits of the Anthropocene
  doi: 10.52842/conf.acadia.2023.xxx        # without https://doi.org/
  pdf: https://papers.cumincad.org/...      # or put the PDF in static/papers/ and write /papers/file.pdf
  url: https://...                          # any other link
  image: publications/noeudal-node.jpg      # file in assets/publications/
  related: [noeudal]                        # project or tool folder names: listed on those pages
  abstract: |
    Abstract text...
  bibtex: |
    @inproceedings{...}
```

The page groups publications by year, adds type buttons (one per `type` present) and a filter box, and makes
abstracts and BibTeX expandable. Always set `type`; without it the entry only shows under "All".
To find a DOI from a title, search the title on https://search.crossref.org.
Publications are not translated (titles stay in their original language).

## Images

- Use JPEG for photos, PNG for diagrams and logos. Max 2400 px on the long side, file names lowercase without spaces.
  `python scripts/images.py` does this for you.
- The site makes all smaller sizes and WebP versions automatically; never upload several sizes.
- `cover.jpg`: landscape works best (it is cropped to 4:3 on cards and 16:9 in the home slideshow).
- Alt text: describe the image in the Markdown `![...]`, it helps accessibility.

## Home page

- Intro text: `content/_index.en.md` and `content/_index.fr.md`.
- Slideshow: projects with `featured: true`, ordered by `weight`.
- Latest news (3), projects (6 newest) and tools are added automatically.

## Translations of interface words

Menu labels, buttons and other fixed words are in `i18n/en.yaml` and `i18n/fr.yaml`.

## URLs and redirects

- English pages are under `/en/`, French under `/fr/`. The language switch goes to the translation of the page.
- Old WordPress addresses keep working through `aliases:` in front matter. Keep them; add one if you rename a slug:
  ```yaml
  aliases:
    - /portfolio/old-slug/
  ```
