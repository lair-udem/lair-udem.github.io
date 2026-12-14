# Publishing to lair.umontreal.ca with cPanel

The site is built on GitHub and published in two places:

- **https://lair-udem.github.io/**: the preview. It updates by itself on every change.
- **https://lair.umontreal.ca/**: the public site on the cPanel hosting. GitHub puts a ready-to-serve copy on the
  `cpanel` branch of the repository. cPanel's **Git Version Control** pulls that branch and copies it into
  `public_html`.

The copy only adds and overwrites files; it never deletes anything. Other folders in `public_html`, such as
`fac/` (building explorer) and `reply/` (RePly game, with its PHP data collection), stay as they are.

---

## Part 1: one-time switch from WordPress

Plan about 30 minutes. The old site stays recoverable at every step.

### 1. Back up WordPress

1. cPanel → **Backup** (or **Backup Wizard**) → download a **Home Directory** backup and the **MySQL database**
   backup of the WordPress database. Keep both files.

### 2. Connect cPanel to GitHub

1. cPanel → **Git™ Version Control** → **Create**.
2. **Clone a Repository**: on.
3. **Clone URL**: `https://github.com/lair-udem/lair-udem.github.io.git`
4. **Repository Path**: `repositories/lair-site`
5. **Repository Name**: `LAIR site` → **Create**.
6. Back in the list, click **Manage** next to the repository. In **Basic Information**, set
   **Checked-Out Branch** to `cpanel` and click **Update**. This step matters: the `main` branch holds the source
   files, not the built site.

### 3. Move WordPress out of the way

Move WordPress, don't delete it, so it can come back if needed.

1. cPanel → **File Manager**. In your home folder (one level above `public_html`), create a folder
   `wordpress-old`.
2. Open `public_html`. Turn on **Settings → Show Hidden Files (dotfiles)**.
3. Select and **Move** into `/wordpress-old` (or the full path File Manager shows, e.g.
   `/home/<user>/wordpress-old`):
   - folders `wp-admin`, `wp-content`, `wp-includes`
   - every file starting with `wp-` (such as `wp-config.php`, `wp-login.php`)
   - `index.php`, `xmlrpc.php`, `license.txt`, `readme.html`, `.htaccess`
4. **Do not move**: `fac`, `reply`, `.well-known`, `cgi-bin`, or any folder you don't recognize. When in
   doubt, leave it and ask.

From now until step 4 is done, the home page shows an error. Do step 4 right away.

### 4. Publish

1. **Git Version Control** → **Manage** → **Pull or Deploy** tab.
2. **Update from Remote**, then **Deploy HEAD Commit**.

### 5. Check

Open these in a private browser window:

- https://lair.umontreal.ca/ → goes to the English home page
- https://lair.umontreal.ca/fr/ → French home page
- https://lair.umontreal.ca/fr/equipe/ → old WordPress address, goes to the new team page
- https://lair.umontreal.ca/fac/ → building explorer still works
- https://lair.umontreal.ca/reply/ → game still loads and records a play

**To undo**: move everything from `wordpress-old` back into `public_html`, overwriting `.htaccess`.

---

## Part 2: publishing updates

After a change is pushed to `main`, wait for the green check in the repository's **Actions** tab (about
2 minutes). Then:

1. cPanel → **Git Version Control** → **Manage** → **Pull or Deploy**.
2. **Update from Remote**, then **Deploy HEAD Commit**.

### Optional: publish automatically

If the hosting allows cron jobs: cPanel → **Cron Jobs** → add a job running every 15 minutes
(`*/15 * * * *`) with this command:

```
cd $HOME/repositories/lair-site && git pull -q --ff-only && /bin/cp -R site/. $HOME/public_html/
```

The public site then follows GitHub within 15 minutes, without clicking anything.

---

## Notes

- Files removed from the site (a deleted news post, a renamed image) stay on the server, because the copy never
  deletes. They are harmless. To clean up, delete the old site folders (`en`, `fr`, `css`, `js`, `img`, `fonts`,
  `publications`) in File Manager and deploy again. Never touch `fac` or `reply`.
- `.htaccess` is regenerated on every build (`scripts/htaccess.py`): real redirects for old addresses, the 404
  page, compression. Edits made on the server are overwritten at the next deploy.
- Never edit files in `repositories/lair-site` on the server: the next pull would fail.
