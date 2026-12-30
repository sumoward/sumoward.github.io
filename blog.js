// Theme management (shared with index.html)
(function initTheme() {
  const root = document.documentElement;
  let saved = null;
  try {
    saved = localStorage.getItem("sumoward-theme");
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  let initial = saved || "classic";
  if (initial === "light") initial = "classic";
  if (initial === "dark") initial = "slate";
  if (!["classic", "weekend", "slate"].includes(initial)) initial = "classic";
  root.setAttribute("data-theme", initial);

  // The inline <head> script owns theme switching (cache-proof); just sync the picker.
  document.querySelectorAll("[data-theme-select]").forEach((s) => { s.value = initial; });
})();

// Live Build Log filtering, search, and rendering
(function initBlog() {
  const feed = document.getElementById("blog-feed");
  const countEl = document.getElementById("blog-count");
  const searchInput = document.getElementById("blog-search");
  const chips = Array.from(document.querySelectorAll(".filter-chip[data-blog-filter]"));
  const statCount = document.getElementById("stat-post-count");
  const statUpdated = document.getElementById("stat-last-updated");

  if (!feed || typeof BUILD_LOG_POSTS === "undefined") return;

  if (statCount) {
    statCount.textContent = `${BUILD_LOG_POSTS.length} entries`;
  }
  if (statUpdated && BUILD_LOG_POSTS.length > 0) {
    statUpdated.textContent = BUILD_LOG_POSTS[0].timestamp;
  }

  let activeFilter = "all";
  let query = "";

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function render() {
    const q = query.trim().toLowerCase();
    const filtered = BUILD_LOG_POSTS.filter((post) => {
      const matchesFilter = activeFilter === "all" || post.categories.includes(activeFilter);
      if (!matchesFilter) return false;
      if (!q) return true;
      const haystack = [
        post.title,
        post.tagLabel,
        post.timestamp,
        post.summary,
        ...post.body,
        ...post.highlights,
        ...post.links.map((l) => l.label),
        ...post.links.map((l) => l.url),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${BUILD_LOG_POSTS.length} build-log entries (newest first)`;
    }

    if (filtered.length === 0) {
      feed.innerHTML = `<p class="project-desc">No build-log entries matched that filter. Try clearing the search or choosing <strong>All</strong>.</p>`;
      return;
    }

    feed.innerHTML = filtered
      .map((post, idx) => {
        const isLatest = activeFilter === "all" && !q && idx === 0;
        const latestBadge = isLatest ? `<span class="featured-badge">Latest</span>` : "";
        const paragraphs = post.body
          .map((p) => {
            const img = p.match(/^!\[(.*)\]\((https:\/\/[^)]+)\)$/);
            if (img) {
              return `<figure class="post-image" style="margin:1.5rem 0"><img src="${escapeHtml(img[2])}" alt="${escapeHtml(img[1])}" loading="lazy" style="max-width:100%;height:auto"><figcaption>${escapeHtml(img[1])}</figcaption></figure>`;
            }
            return p.startsWith("## ")
              ? `<h3 class="post-subhead">${escapeHtml(p.slice(3))}</h3>`
              : `<p>${escapeHtml(p)}</p>`;
          })
          .join("");
        const highlights =
          post.highlights && post.highlights.length > 0
            ? `<div class="post-highlights">
                <p class="post-highlights-title mono">Key Takeaways &amp; Actions</p>
                <ul>${post.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
              </div>`
            : "";
        const links =
          post.links && post.links.length > 0
            ? `<div class="post-links">
                ${post.links
                  .map(
                    (l) =>
                      `<a class="post-link-pill${l.kind === "wiki" ? " is-wiki" : ""}" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
                  )
                  .join("")}
              </div>`
            : "";

        return `
          <article id="${escapeHtml(post.id)}" class="post-card${isLatest ? " is-latest" : ""}">
            <div class="post-meta-row">
              <div class="post-meta-left">
                <time class="post-time mono" datetime="${escapeHtml(post.isoDate)}">${escapeHtml(post.timestamp)}</time>
                <span class="project-surface">${escapeHtml(post.tagLabel)}</span>
                ${latestBadge}
              </div>
              <a class="post-permalink mono" href="blog/${escapeHtml(post.id)}.html" title="Permalink to this entry">#link</a>
            </div>
            <h2 class="post-title">${escapeHtml(post.title)}</h2>
            <p class="post-summary">${escapeHtml(post.summary)}</p>
            <div class="post-body">${paragraphs}</div>
            ${highlights}
            ${links}
          </article>
        `;
      })
      .join("");
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.blogFilter || "all";
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-selected", String(active));
      });
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      query = event.target.value || "";
      render();
    });
  }

  // Old hash permalinks (blog.html#<slug>) redirect to the static article page.
  const hashId = window.location.hash.replace(/^#/, "");
  if (hashId && BUILD_LOG_POSTS.some((post) => post.id === hashId)) {
    window.location.replace(`blog/${hashId}.html`);
    return;
  }

  render();
})();
