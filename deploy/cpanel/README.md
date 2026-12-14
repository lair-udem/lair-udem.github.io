# cpanel branch: built site for lair.umontreal.ca

Do not edit this branch. GitHub Actions rebuilds it from `main` on every change.

- `site/` is the built site, made for https://lair.umontreal.ca/.
- `.cpanel.yml` tells cPanel's Git Version Control to copy `site/` into `public_html`.

Setup and publishing steps: `docs/deploy-cpanel.md` on the `main` branch.
