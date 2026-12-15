# VAMOS website

A static website (plain HTML/CSS/JS), ready for GitHub Pages.

```
index.html        page structure (no need to edit)
content.js        ← ALL text, links, schedule, image paths — edit this
assets/style.css  colors, fonts, layout
assets/main.js    builds the page from content.js
images/           put your photos here (.webp, about 1000–1400 px on the long side)
tools/prerender.mjs  writes the built page into index.html (see below)
```

## After every change: build

`index.html` holds the whole page already built, so Google can read every text
without running JavaScript. After you change `content.js`, `assets/main.js` or
`assets/style.css`, rebuild it before you commit:

```bash
npm install      # first time only
npm run build
```

It also stamps a new `?v=` on the CSS/JS links, so visitors' browsers load the
new files instead of an old cached copy. If you forget to build, visitors still
see the new content (main.js rebuilds the page in the browser), but Google reads
the old text until the next build.

## Editing content

Open `content.js` in any text editor and change the text inside the quotes.
Keep the quotes and the commas between items.

- **Schedule**: `schedule.courses` → add/remove `{ code, days, time, start }` rows.
- **Program**: `program.levels` — one `{ code, hours, months, summary, units, grammar }` per level, shown as tabs.
  `program.stages` are the 4 roadmap steps (A1, A2, B1, B2) above the tabs.
  A course named "Khóa A1.1" in the schedule links to the A1.1 tab automatically.
- **Photos**: copy images into `images/` and list them in `classes.photos`
  or `workshop.images`. Any missing file shows a striped
  placeholder that says which file name it expects.
- **Feedback**: `feedback.items` — one `{ quote, name, class, image }` per student.
  `image` is the original chat screenshot, opened by the "Xem tin nhắn gốc" button.
- **Teachers**: `teachers.profiles` — one `{ name, role, bio, photo }` per teacher (portrait photos, ~4:5).
  `teachers.items` are the team-strength chips above them.
- **Hero photo columns**: `hero.photos` (leave `[]` to reuse the class + workshop photos).
- **Buttons**: `navCta`, `hero.ctaPrimary`, `hero.ctaSecondary` — use `url` for a link or `target` for a section.
- **Scrolling words band**: `ticker`.
- **Logo**: set `logoImage: "images/logo.png"` to use your own logo file instead
  of the built-in text logo.
- **Colors**: change the values at the top of `assets/style.css` (`--red`, `--yellow`, …).

## "Tự học" pages (/tu-hoc/)

The "Vamos 1 phút" lessons live in `tu-hoc.js` (one `{ ... }` block per lesson,
images in `images/tu-hoc/`). `npm run build` turns each lesson into its own page
`/tu-hoc/<slug>/`, rebuilds the list page `/tu-hoc/` and rewrites `sitemap.xml`.
Styles for these pages: `assets/tu-hoc.css`. Never edit the files in `tu-hoc/` by hand.

## Preview on your computer

Double-clicking `index.html` works in most browsers. If something doesn't load,
run a local server in this folder:

```bash
python3 -m http.server 8000
```

then open http://localhost:8000

## Publish free on GitHub Pages

1. Create a new public repository on github.com (e.g. `vamos`).
2. Upload all files in this folder (drag & drop on the repo page → "Commit changes"),
   or from a terminal:
   ```bash
   git init && git add . && git commit -m "VAMOS website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/vamos.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. After ~1 minute the site is live at `https://<your-username>.github.io/vamos/`.

To update the site later, edit `content.js`, run `npm run build`, then commit
and push — it redeploys automatically.

Tip: name the repository `<your-username>.github.io` to get the shorter URL
`https://<your-username>.github.io/`. A custom domain can be added under Settings → Pages.
