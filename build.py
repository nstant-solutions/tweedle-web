#!/usr/bin/env python3
"""Builds the document pages (privacy, terms, support, 404) from src/*.html.

Run from this folder:  python3 build.py
The landing page (index.html) is written by hand and is not touched.
"""
import pathlib

ROOT = pathlib.Path(__file__).parent
SITE = "https://nstant-solutions.github.io/tweedle-web/"

PAGES = [
    # slug, source, title, heading, intro, description, peek bird
    ("privacy", "privacy.html", "Privacy policy · Tweedle", "Privacy policy",
     "What Tweedle uses, and why. The short version: no accounts, your progress stays on your phone.",
     "How Tweedle, the bird logic puzzle, handles your information: no accounts, progress stays on your device, ads by Google AdMob.",
     "img/idle.svg"),
    ("terms", "terms.html", "Terms of use · Tweedle", "Terms of use",
     "The rules of the meadow, in plain words.",
     "The terms of use for Tweedle, the calm hex logic puzzle for iPhone and Android.",
     "birds/bluebird.svg"),
    ("support", "support.html", "Support · Tweedle", "Support",
     "Stuck on a patch, missing a purchase, or found a bug? We're here to help.",
     "Help with Tweedle: how to play, restoring purchases, refunds, progress, reminders and ad choices.",
     "img/call.svg"),
]



def shell(title, desc, canonical, base, body, noindex=False):
    robots = '<meta name="robots" content="noindex">' if noindex else ""
    canon = f'<link rel="canonical" href="{canonical}">' if canonical else ""
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
{canon}{robots}
<meta name="theme-color" content="#22523C">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Tweedle">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{SITE}assets/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{base}favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="{base}assets/img/mark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{base}apple-touch-icon.png">
<link rel="preload" href="{base}assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{base}assets/fonts/nunito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{base}assets/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav solid" id="nav">
  <div class="wrap">
    <a class="brand" href="{base}" aria-label="Tweedle home"><img src="{base}assets/img/icon-192.png" width="38" height="38" alt="">Tweedle</a>
    <nav class="nav-links" aria-label="Site">
      <a href="{base}#play">How to play</a>
      <a href="{base}support/">Support</a>
      <a href="{base}privacy/">Privacy</a>
    </nav>
    <a class="nav-cta" href="{base}#get" data-store-auto>Get the app</a>
  </div>
</header>
{body}
<footer class="foot">
  <div class="wrap">
    <a class="brand" href="{base}"><img src="{base}assets/img/icon-192.png" width="38" height="38" alt="">Tweedle</a>
    <nav aria-label="Footer">
      <a href="{base}support/">Support</a>
      <a href="{base}privacy/">Privacy policy</a>
      <a href="{base}terms/">Terms of use</a>
      <a href="mailto:nstantsolutions@gmail.com">Contact</a>
    </nav>
    <p class="legal">© 2026 nstant. Apple and the Apple logo are trademarks of Apple Inc. App Store is a service mark of Apple Inc. Google Play and the Google Play logo are trademarks of Google LLC.</p>
  </div>
</footer>
<script src="{base}assets/site.js" defer></script>
</body>
</html>
"""


def doc_body(heading, intro, peek, base, content):
    return f"""<main id="main">
  <section class="doc-hero">
    <div class="hero-bg" aria-hidden="true">
      <i class="hex-float" style="--s:300px;right:-80px;top:-60px;--a:.06;--d:26s"></i>
      <i class="hex-float" style="--s:160px;left:-40px;bottom:-30px;--a:.05;--d:20s"></i>
    </div>
    <div class="wrap">
      <h1>{heading}</h1>
      <p>{intro}</p>
    </div>
    <img class="peek" src="{base}assets/{peek}" alt="" style="--w:130px">
  </section>
  <article class="doc">
{content}
  </article>
</main>"""


def main():
    for slug, src, title, heading, intro, desc, peek in PAGES:
        content = (ROOT / "src" / src).read_text()
        out = ROOT / slug / "index.html"
        out.parent.mkdir(exist_ok=True)
        out.write_text(shell(title, desc, f"{SITE}{slug}/", "../", doc_body(heading, intro, peek, "../", content)))
        print("wrote", out.relative_to(ROOT))

    # 404: GitHub Pages serves it at any depth, so links use absolute paths.
    base = "/tweedle-web/"
    body = f"""<main id="main">
  <section class="doc-hero" style="min-height:100vh;display:grid;place-items:center;text-align:center;padding:120px 0 80px">
    <div class="wrap">
      <img src="{base}assets/img/worry.svg" alt="" width="160" height="160" style="margin:0 auto 12px;width:160px">
      <h1>This patch is empty.</h1>
      <p>We listened everywhere, but there's no page here.</p>
      <p style="margin-top:28px"><a class="btn btn-primary" style="background:var(--r3);color:var(--ink);box-shadow:0 4px 0 #B9841C" href="{base}">Back to the meadow</a></p>
    </div>
  </section>
</main>"""
    (ROOT / "404.html").write_text(shell("Page not found · Tweedle", "This page could not be found.", None, base, body, noindex=True))
    print("wrote 404.html")


if __name__ == "__main__":
    main()
