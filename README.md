# tweedle-web

The Tweedle website, served by GitHub Pages from `main` at its custom domain (DNS at GoDaddy):
https://playtweedle.com/ (the old nstant-solutions.github.io/tweedle-web/ address redirects here)

Plain static files, no build step needed to serve. Design: Figma file `5adW4TOhySDXEmhu2KrLVm`,
page "Website · landing". Colors and type follow `docs/design/tokens.json` in the game repo.

| Path | What |
| --- | --- |
| `index.html` | Landing page (hand-written): hero, playable demo patch, features, FAQ, bird parade, store links. SEO meta, Open Graph and JSON-LD (VideoGame + MobileApplication, FAQPage) live in its `<head>`. |
| `assets/site.css`, `assets/site.js` | Shared styles and scripts for every page. |
| `src/*.html` | Bodies of the privacy, terms and support pages. |
| `build.py` | Wraps `src/*.html` in the site header and footer: writes `privacy/`, `terms/`, `support/` and `404.html`. |
| `src/og.html` | Source of the share image `assets/img/og.jpg` (1200×630). |
| `assets/birds`, `assets/tiles`, `assets/img`, `assets/icons`, `assets/audio` | Copied from the game repo (`assets/art`, `assets/icons/game`, `assets/audio`). |
| `assets/fonts` | Fraunces and Nunito, subset to Latin woff2 (OFL). |
| `sitemap.xml`, `robots.txt`, `site.webmanifest`, `app-ads.txt` | Crawlers and stores. |

## Privacy policy

Its source is `docs/privacy_policy.md` in the game repo. After changing that file:

```sh
gh api /markdown -f mode=markdown -F text=@../tweedle/docs/privacy_policy.md > src/privacy.html
python3 build.py
```

Then remove the `<h1>` and the GitHub anchor wrappers from `src/privacy.html` if they appear, and
bump the privacy `lastmod` in `sitemap.xml`.

## Share image

```sh
python3 -m http.server 8765 &
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
  --window-size=1200,630 --screenshot=og.png "http://localhost:8765/src/og.html"
sips -s format jpeg -s formatOptions 85 og.png --out assets/img/og.jpg && rm og.png
```
