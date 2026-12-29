# Muhammad Ahsan Iqbal — Cloud Engineering Portfolio

Static, zero-build portfolio designed for GitHub Pages. Keeps the existing repository's plain HTML/CSS/JS stack while replacing the previous hacker/matrix theme with a premium cloud-engineering design system.

## Files

- `index.html` — semantic markup, inline SVG infrastructure topology and icon sprite
- `style.css` — design tokens, responsive layouts, reduced-motion support
- `script.js` — mobile navigation, scroll spy, reveal-on-scroll, contact form handling
- `assets/cv.pdf` — downloadable CV (copied from your documents)
- `assets/headshot.png` — portrait used in the About section
- `assets/favicon.svg` — cloud monogram favicon

## Sections

Home (hero + reference architecture visual), About, Skills, Projects, Cloud Labs, Experience & Education, Contact. Existing content preserved: project names, skills, CV download, contact form and WhatsApp quick-contact link.

## Deploy to GitHub Pages

From this folder:

```bash
git init
git add .
git commit -m "Redesign portfolio as cloud engineering platform"
git branch -M main
git remote add origin https://github.com/Muhammad-Ahsan-Iqbal/Muhammad-Ahsan-Iqbal.github.io.git
git push -u origin main --force
```

Then enable **Settings → Pages → Deploy from a branch → main / (root)**. The site will be live at https://muhammad-ahsan-iqbal.github.io/.

> `--force` replaces the old single-file site (including the legacy `style.css` / `script.js` experiments) with this version. Use a branch + pull request instead if you want to review the diff on GitHub first.

## Contact form

The form validates input and opens a prefilled `mailto:` message to `muhammadahsaniqbal1819@gmail.com`. To use a backend instead, replace the `submit` handler in `script.js`.

## Content updates

- Replace `assets/cv.pdf` whenever your CV changes — all Download CV links point to it.
- Lab statuses in the **Cloud Labs** section are intentionally honest ("Hands-on", "In progress", "Next up"); update them as labs are completed.
