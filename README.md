# LAIR website

Website of LAIR, the Laboratory for Architecture, Informatics and Robotics (Université de Montréal).
Static site built with [Hugo](https://gohugo.io), bilingual (English / French).

- **Test site:** https://lair-udem.github.io/
- **How content is organised:** [docs/content-guide.md](docs/content-guide.md)
- **Instructions for AI assistants:** [CLAUDE.md](CLAUDE.md)

## Adding content

1. Put photos and notes in `inbox/`, then ask the AI assistant to add the news item, project, etc.
   Or create the folder yourself following the content guide (`hugo new content news/2026-12-01-my-news`).
2. Check: `python scripts/check.py`
3. Preview: `hugo server`, open http://localhost:1313/
4. Publish: commit and push to `main`. GitHub builds and publishes in about a minute.

## Install (once)

```
winget install Hugo.Hugo.Extended
winget install Git.Git
pip install pillow
```

## Going live on lair.umontreal.ca

1. In `hugo.toml`: set `baseURL = "https://lair.umontreal.ca/"` and `noindex = false`.
2. Add a file `static/CNAME` containing `lair.umontreal.ca`.
3. Ask UdeM IT to point `lair.umontreal.ca` to `lair-udem.github.io` with a CNAME record.
4. In GitHub: repository Settings → Pages → Custom domain `lair.umontreal.ca`, tick "Enforce HTTPS".
   Also verify the domain in the organization settings (Settings → Pages → Add a domain).
