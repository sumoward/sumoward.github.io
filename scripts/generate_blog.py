#!/usr/bin/env python3
"""Generate static blog article pages, RSS feed, sitemap and robots.txt.

Authoring flow stays the same: edit posts.js (newest first, first-person
singular voice; a body string starting with "## " is a subheading), then run:

    python3 scripts/generate_blog.py

This writes blog/<slug>.html for every post (full content in HTML, with
per-article canonical/Open Graph/Twitter/JSON-LD metadata so individual
articles are properly shareable), plus feed.xml, sitemap.xml and
robots.txt. Commit the generated files alongside posts.js.

posts.js is parsed as data, never executed.
"""
import html
import json
import re
import sys
from email.utils import format_datetime
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://sumoward.github.io"
AUTHOR = "Brian Ward"
KEYS = ("id|timestamp|isoDate|title|tagLabel|categories|summary|body|"
        "highlights|links|label|url|kind|videos|youtubeId|caption")


def load_posts(path: Path):
    text = path.read_text(encoding="utf-8")
    start = text.index("[")
    end = text.rindex("]") + 1
    array = text[start:end]
    # Quote bare object keys and drop trailing commas so it parses as JSON.
    array = re.sub(r'(?<![\w"])(' + KEYS + r"):", r'"\1":', array)
    array = re.sub(r",(\s*[\]}])", r"\1", array)
    return json.loads(array)


def esc(value):
    return html.escape(str(value), quote=True)


def render_body(post, heading="h2"):
    """Body strings starting with "## " render as subheadings, the rest as paragraphs."""
    parts = []
    for p in post["body"]:
        img = re.fullmatch(r"!\[(.*)\]\((https://[^)]+)\)", p)
        if img:
            parts.append(
                f'<figure class="post-image" style="margin:1.5rem 0">'
                f'<img src="{esc(img.group(2))}" alt="{esc(img.group(1))}" '
                f'loading="lazy" style="max-width:100%;height:auto">'
                f'<figcaption>{esc(img.group(1))}</figcaption></figure>')
        elif p.startswith("## "):
            parts.append(f'<{heading} class="post-subhead">{esc(p[3:])}</{heading}>')
        else:
            parts.append(f"<p>{esc(p)}</p>")
    return parts


def article_url(post):
    return f"{SITE}/blog/{post['id']}.html"


def render_article(post, prev_post, next_post):
    url = article_url(post)
    paragraphs = "\n".join(f"            {part}" for part in render_body(post))
    highlights = ""
    if post.get("highlights"):
        items = "\n".join(f"                <li>{esc(h)}</li>" for h in post["highlights"])
        highlights = f"""
            <div class="post-highlights">
              <p class="post-highlights-title mono">Key Takeaways &amp; Actions</p>
              <ul>
{items}
              </ul>
            </div>"""
    links = ""
    if post.get("links"):
        pills = "\n".join(
            f'              <a class="post-link-pill{" is-wiki" if l.get("kind") == "wiki" else ""}" '
            f'href="{esc(l["url"])}" target="_blank" rel="noopener noreferrer">{esc(l["label"])} &#8599;</a>'
            for l in post["links"]
        )
        links = f"""
            <div class="post-links">
{pills}
            </div>"""
    videos = ""
    if post.get("videos"):
        blocks = []
        for v in post["videos"]:
            vid = esc(v["youtubeId"])
            blocks.append(f"""            <figure class="post-video" style="margin:1.5rem 0">
              <div style="position:relative;padding-top:56.25%">
                <iframe src="https://www.youtube-nocookie.com/embed/{vid}" title="{esc(v['label'])}" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>
              </div>
              <figcaption><strong>{esc(v['label'])}</strong> — {esc(v.get('caption',''))} <a href="https://www.youtube.com/watch?v={vid}" target="_blank" rel="noopener noreferrer">Watch on YouTube &#8599;</a></figcaption>
            </figure>""")
        videos = "\n" + "\n".join(blocks)
    nav = []
    if next_post:
        nav.append(f'<a href="{esc(next_post["id"])}.html">&#8592; Newer: {esc(next_post["title"])}</a>')
    if prev_post:
        nav.append(f'<a href="{esc(prev_post["id"])}.html">Older: {esc(prev_post["title"])} &#8594;</a>')
    nav_html = "\n              ".join(nav)
    json_ld = json.dumps({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post["title"],
        "description": post["summary"],
        "datePublished": post["isoDate"],
        "author": {"@type": "Person", "name": AUTHOR, "url": SITE + "/"},
        "mainEntityOfPage": url,
        "url": url,
    }, ensure_ascii=False, indent=2)
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{esc(post['title'])} — Brian Ward (sumoward)</title>
  <meta name="description" content="{esc(post['summary'])}">
  <meta name="author" content="{AUTHOR}">
  <link rel="canonical" href="{url}">
  <link rel="alternate" type="application/rss+xml" title="Build Log — Brian Ward (sumoward)" href="{SITE}/feed.xml">

  <meta property="og:type" content="article">
  <meta property="og:url" content="{url}">
  <meta property="og:title" content="{esc(post['title'])}">
  <meta property="og:description" content="{esc(post['summary'])}">
  <meta property="og:site_name" content="sumoward.github.io">
  <meta property="article:published_time" content="{esc(post['isoDate'])}">
  <meta property="article:author" content="{AUTHOR}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="{esc(post['title'])}">
  <meta name="twitter:description" content="{esc(post['summary'])}">

  <script type="application/ld+json">
{json_ld}
  </script>
  <script>
    (function () {{
      var THEMES = ["classic", "weekend", "slate"];
      function normalise(v) {{
        if (v === "light") v = "classic";
        if (v === "dark") v = "slate";
        return THEMES.indexOf(v) === -1 ? "classic" : v;
      }}
      var saved = null;
      try {{ saved = localStorage.getItem("sumoward-theme"); }} catch (e) {{}}
      document.documentElement.setAttribute("data-theme", normalise(saved));
      function sync() {{
        var current = document.documentElement.getAttribute("data-theme") || "classic";
        document.querySelectorAll("[data-theme-select]").forEach(function (s) {{ s.value = current; }});
      }}
      document.addEventListener("DOMContentLoaded", sync);
      document.addEventListener("change", function (event) {{
        var target = event.target;
        if (!target || !target.matches || !target.matches("[data-theme-select]")) return;
        var next = normalise(target.value);
        document.documentElement.setAttribute("data-theme", next);
        try {{ localStorage.setItem("sumoward-theme", next); }} catch (e) {{}}
        sync();
      }});
    }})();
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../styles.css?v=ft3-20261220">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="../index.html" aria-label="sumoward home">
        <span class="brand-mark" aria-hidden="true">sw</span>
        <span class="brand-text">
          <strong>sumoward</strong>
          <span class="brand-sub">/ build log</span>
        </span>
      </a>
      <nav class="site-nav" aria-label="Primary">
        <a href="../index.html">Home</a>
        <a href="../index.html#explorations">Explorations</a>
        <a href="../blog.html" class="is-current" aria-current="page">Build Log</a>
        <a href="https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned" target="_blank" rel="noopener noreferrer">AI Lessons &#8599;</a>
        <a href="../index.html#connect">Connect</a>
      </nav>
      <label class="theme-picker"><span class="theme-picker-label">Edition</span><select class="theme-select" data-theme-select aria-label="Page style"><option value="classic">Classic</option><option value="weekend">Weekend</option><option value="slate">Slate</option></select></label>
    </div>
  </header>

  <main id="main">
    <section class="section">
      <div class="container">
        <p class="mono"><a href="../blog.html">&#8592; All build log entries</a></p>
        <article class="post-card">
          <div class="post-meta-row">
            <div class="post-meta-left">
              <time class="post-time mono" datetime="{esc(post['isoDate'])}">{esc(post['timestamp'])}</time>
              <span class="project-surface">{esc(post['tagLabel'])}</span>
            </div>
            <a class="post-permalink mono" href="{url}" title="Permalink to this entry">#link</a>
          </div>
          <h1 class="post-title">{esc(post['title'])}</h1>
          <p class="post-summary">{esc(post['summary'])}</p>
          <div class="post-body">
{paragraphs}
          </div>{videos}{highlights}{links}
        </article>
        <nav class="post-links" aria-label="More entries">
              {nav_html}
        </nav>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p><strong>{AUTHOR}</strong> · Dublin, Ireland · Built with curiosity, plain HTML/CSS/JS, and human + agent interplay.</p>
      <p class="mono">
        <a href="../index.html">Home</a> ·
        <a href="../blog.html">Build Log</a> ·
        <a href="{SITE}/feed.xml">RSS</a> ·
        <a href="https://github.com/sumoward" target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
    </div>
  </footer>
</body>
</html>
"""


def render_feed(posts):
    items = []
    for post in posts:
        url = article_url(post)
        published = datetime.fromisoformat(post["isoDate"].replace("Z", "+00:00"))
        body_html = "".join(render_body(post, "h3"))
        items.append(f"""    <item>
      <title>{esc(post['title'])}</title>
      <link>{url}</link>
      <guid isPermaLink="true">{url}</guid>
      <pubDate>{format_datetime(published.astimezone(timezone.utc))}</pubDate>
      <author>{AUTHOR}</author>
      <description>{esc(post['summary'])}</description>
      <content:encoded><![CDATA[{body_html}]]></content:encoded>
    </item>""")
    latest = datetime.fromisoformat(posts[0]["isoDate"].replace("Z", "+00:00")) if posts else datetime.now(timezone.utc)
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Build Log — Brian Ward (sumoward)</title>
    <link>{SITE}/blog.html</link>
    <atom:link href="{SITE}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Live build log and field notes by Brian Ward (sumoward): building in public with AI agents across desktop, Android, Chrome, and open source.</description>
    <language>en-ie</language>
    <lastBuildDate>{format_datetime(latest.astimezone(timezone.utc))}</lastBuildDate>
{chr(10).join(items)}
  </channel>
</rss>
"""


def render_sitemap(posts):
    urls = [(f"{SITE}/", None), (f"{SITE}/blog.html", posts[0]["isoDate"][:10] if posts else None)]
    urls += [(article_url(p), p["isoDate"][:10]) for p in posts]
    entries = []
    for loc, lastmod in urls:
        mod = f"\n    <lastmod>{lastmod}</lastmod>" if lastmod else ""
        entries.append(f"  <url>\n    <loc>{loc}</loc>{mod}\n  </url>")
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + "\n".join(entries) + "\n</urlset>\n")


def main():
    posts = load_posts(ROOT / "posts.js")
    blog_dir = ROOT / "blog"
    blog_dir.mkdir(exist_ok=True)
    for i, post in enumerate(posts):
        prev_post = posts[i + 1] if i + 1 < len(posts) else None
        next_post = posts[i - 1] if i > 0 else None
        (blog_dir / f"{post['id']}.html").write_text(
            render_article(post, prev_post, next_post), encoding="utf-8")
    (ROOT / "feed.xml").write_text(render_feed(posts), encoding="utf-8")
    (ROOT / "sitemap.xml").write_text(render_sitemap(posts), encoding="utf-8")
    (ROOT / "robots.txt").write_text(
        f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")
    print(f"Generated {len(posts)} article pages, feed.xml, sitemap.xml, robots.txt")


if __name__ == "__main__":
    sys.exit(main())
