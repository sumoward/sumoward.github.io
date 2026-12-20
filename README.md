# sumoward.github.io

[![CI](https://github.com/sumoward/sumoward.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/sumoward/sumoward.github.io/actions/workflows/ci.yml)
[![Live Site](https://img.shields.io/badge/Site-sumoward.github.io-1f7a4c.svg)](https://sumoward.github.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-1f7a4c.svg)](LICENSE)

Personal website and open learning lab for **Brian Ward** (`sumoward`), published via GitHub Pages at **https://sumoward.github.io**.

## What This Site Is

This GitHub account is a play area and learning space for exploring how an individual software developer interplays with AI agents and code across:

- **Hardware & desktop** (Linux / Omarchy Quattro plugins in Rust, QML, and Shell)
- **Phone** (Native Android apps in Kotlin + Jetpack Compose, CameraX, and on-device ML Kit)
- **Browser** (Chrome Manifest V3 extensions in TypeScript and zero-build JavaScript)
- **Languages** (C, Elixir, Rust, Kotlin, TypeScript, Python, Shell)
- **AI products & agents** (Coding agents, BYOK cloud LLMs, and local Ollama)

The coding itself is interesting, but the deeper theme is **exploration, expansion, and change in the individual developer**—building small, free, privacy-respecting tools along the way.

## Structure

- `index.html` — Semantic page structure, philosophy, surfaces, interactive exploration catalog, and LinkedIn-friendly Open Graph metadata.
- `styles.css` — Responsive light/dark editorial stylesheet with zero external CSS frameworks.
- `app.js` — Surface filtering, instant search, and theme persistence.
- `.nojekyll` — Serves static assets directly on GitHub Pages without Jekyll processing.

## Local Preview

Open `index.html` directly in a browser, or run any lightweight static server:

```sh
python3 -m http.server 8000
```

## Build Log

Articles are authored in `posts.js` (newest first, first-person singular
voice). Start a body string with `## ` to render it as a subheading. Each
article also gets a static, shareable page at
`blog/<slug>.html` with its own canonical/Open Graph metadata. After
editing `posts.js`, regenerate the static pages, RSS feed, sitemap and
robots.txt with:

```sh
python3 scripts/generate_blog.py
```

Commit the generated files alongside `posts.js`. Old `blog.html#<slug>`
links redirect to the static article pages.
