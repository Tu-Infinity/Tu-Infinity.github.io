# Tu Infinity

The website for Tu Infinity: Android apps and photography by Tu.
Live at <https://tu-infinity.github.io/>.

Built with [Astro](https://astro.build). It compiles to plain static files and is published
to GitHub Pages by the workflow in `.github/workflows/deploy.yml` on every push to `main`.

## Working on it

```
npm install     # once
npm run dev     # local preview at http://localhost:4321
npm run build   # production build into dist/
```

## Where things live

| What | Where |
|---|---|
| Colours, type, spacing | `src/styles/tokens.css` |
| Name, email, links, navigation | `src/data/site.ts` |
| Websites (one file each) | `src/data/websites/` |
| Website icons and previews | `src/assets/websites/<slug>/` |
| Mods (one file each) | `src/data/mods/` |
| Mod icons and previews | `src/assets/mods/<slug>/` |
| Apps (one file each) | `src/data/apps/` |
| App icons and screenshots | `src/assets/apps/<slug>/` |
| Photographs | `src/assets/photos/<category>/` |
| Privacy policies | `src/content/privacy/<slug>.md` |
| Logo (vector) | `src/assets/logo/tu-infinity-mark.svg`, `src/lib/logo.ts` |
| AdMob publisher file | `app-ads.txt` at the top of the repo (published as-is at `/app-ads.txt`) |
| Other files served as-is (`robots.txt`, favicon) | `public/` |

## Add an app

1. Copy `src/data/apps/count-up.ts` to `src/data/apps/<slug>.ts` and edit the text, links and `theme` colours.
2. Add `src/assets/apps/<slug>/icon.svg` (or `.png`) and put screenshots in `src/assets/apps/<slug>/screenshots/`.
   They are shown in file-name order.
3. Add `src/content/privacy/<slug>.md` with the same three lines of front matter as the existing policies.

The app then appears on the homepage, the apps index, its own page at `/apps/<slug>/`,
the support page, the privacy index and the footer.

## Add a website

1. Copy `src/data/websites/weird-asian-foods.ts` to `src/data/websites/<slug>.ts` and edit the text, link and `theme` colours.
2. Add `src/assets/websites/<slug>/icon.svg` (or `.png`) and a wide screenshot named `preview.webp` (or `.png`).

The website then appears on the Websites page and in the footer. The one with the lowest `order` is the second banner on the homepage.

## Add a mod

1. Copy `src/data/mods/pedestrian-control.ts` to `src/data/mods/<slug>.ts` and edit the text, link and `theme` colours.
2. Add `src/assets/mods/<slug>/icon.svg` (or `.png`) and a wide picture or screenshot named `preview.webp` (or `.png`, `.jpg`, `.svg`).

The mod then appears on the Mods page and in the footer. The one with the lowest `order` is the banner at the very top of the homepage.

## Add photographs

Drop images into `src/assets/photos/<category>/`. See `src/assets/photos/README.md`.

## Notes

- `app-ads.txt` stays at the top of the repo. `src/pages/app-ads.txt.ts` publishes it unchanged at the site root.
- `source-material/` holds the original privacy policy text exports. It is not published.
