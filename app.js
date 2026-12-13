const PROJECTS = [
  {
    name: "omarchy-dev-vm",
    title: "Omarchy Dev VM",
    repo: "https://github.com/sumoward/omarchy-dev-vm",
    wiki: "https://github.com/sumoward/omarchy-dev-vm/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-dev-vm/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Omarchy · AI",
    categories: ["featured", "desktop", "ai"],
    languages: ["Omarchy 4.6", "VirtualBox", "Docker", "Ollama"],
    description:
      "Reproducible, code-defined Omarchy 4.6 (Quattro) developer VM with a Dockerized SSH provisioner, Hyprland/VirtualBox fixes, AI agents, Ollama models, and a standalone Arch/Ollama Docker Compose stack.",
    explored:
      "Idempotent VM provisioning, declarative package/plugin/model lists, and keeping a fast container mirror alongside a full desktop VM.",
    featured: true,
  },
  {
    name: "omarchy-meeting-hud",
    title: "Omarchy Meeting HUD",
    repo: "https://github.com/sumoward/omarchy-meeting-hud",
    wiki: "https://github.com/sumoward/omarchy-meeting-hud/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-meeting-hud/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop · AI",
    categories: ["featured", "desktop", "ai"],
    languages: ["Omarchy Quattro", "QML", "Python", "PipeWire"],
    description:
      "Cross-app Meeting HUD plugin for Omarchy Quattro featuring mic/camera guards, auto-DND, and local transcription across Meet, Zoom, Slack, and Teams.",
    explored:
      "Connecting local hardware state (mic/cam) and local speech-to-text into a Linux desktop workflow without cloud bots.",
    featured: true,
  },
  {
    name: "byok-text-fixer",
    title: "BYOK Text Fixer",
    repo: "https://github.com/sumoward/byok-text-fixer",
    wiki: "https://github.com/sumoward/byok-text-fixer/wiki",
    aiLessons: "https://github.com/sumoward/byok-text-fixer/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · AI",
    categories: ["featured", "browser", "ai"],
    languages: ["TypeScript", "Manifest V3", "Chrome Extension", "Playwright"],
    description:
      "Press Alt+Shift+F in any text field to fix spelling, grammar, and punctuation in place using your own API key (OpenAI, Anthropic, Gemini, OpenAI-compatible) or local Ollama.",
    explored:
      "On-demand MV3 scripting, formatting-preserving word diffs in contenteditable editors, and unifying cloud + local Ollama providers.",
    featured: true,
  },
  {
    name: "bill-splitter",
    title: "BillSplit for Android",
    repo: "https://github.com/sumoward/bill-splitter",
    wiki: "https://github.com/sumoward/bill-splitter/wiki",
    aiLessons: "https://github.com/sumoward/bill-splitter/wiki/AI-Lessons-Learned",
    surfaceLabel: "Android · On-Device ML",
    categories: ["featured", "mobile", "ai"],
    languages: ["Kotlin", "Jetpack Compose", "CameraX", "ML Kit"],
    description:
      "Photograph or import a restaurant receipt, run on-device ML Kit OCR with zero API keys, assign items to diners, and export text or PNG settlement summaries.",
    explored:
      "On-device OCR pipelines, integer-cent split math for tax/tip/discounts, temporary camera capture privacy, and Android CI checks.",
    featured: true,
  },
  {
    name: "grocery-list-android",
    title: "Grocery List for Android",
    repo: "https://github.com/sumoward/grocery-list-android",
    wiki: "https://github.com/sumoward/grocery-list-android/wiki",
    aiLessons: "https://github.com/sumoward/grocery-list-android/wiki/AI-Lessons-Learned",
    surfaceLabel: "Android · Daily Utility",
    categories: ["featured", "mobile"],
    languages: ["Kotlin", "Jetpack Compose", "Room", "WorkManager"],
    description:
      "Family grocery list with aisle auto-sorting, recurring staples checked in the background, 'What am I forgetting?' prompts, WhatsApp sharing, and Irish supermarket deep links.",
    explored:
      "Offline-first Room + WorkManager architecture, Android share-sheet parsing, and iterating on an everyday household tool with coding agents.",
    featured: true,
  },
  {
    name: "egg-timer-chrome",
    title: "Egg, exactly (Chrome)",
    repo: "https://github.com/sumoward/egg-timer-chrome",
    wiki: "https://github.com/sumoward/egg-timer-chrome/wiki",
    aiLessons: "https://github.com/sumoward/egg-timer-chrome/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · Zero-Build JS",
    categories: ["featured", "browser"],
    languages: ["JavaScript", "Manifest V3", "Python"],
    description:
      "Plain JS/HTML/CSS Chrome extension for soft, medium, and hard-boiled eggs—with a 2-minute ice-bath timer, MV3 offscreen audio bell, and sleep/restart recovery.",
    explored:
      "Zero-dependency browser engineering, Chrome alarms/offscreen reliability, accessible live regions, and Chrome Web Store packaging.",
    featured: true,
  },
  {
    name: "ai-quota-dashboard",
    title: "AI Quota Dashboard",
    repo: "https://github.com/sumoward/ai-quota-dashboard",
    wiki: "https://github.com/sumoward/ai-quota-dashboard/wiki",
    aiLessons: "https://github.com/sumoward/ai-quota-dashboard/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · AI Tooling",
    categories: ["browser", "ai"],
    languages: ["TypeScript", "React", "Manifest V3"],
    description:
      "Chrome extension tracking AI token limits, spend, burn pace, and prepaid balances across Claude, OpenAI, Gemini, Cursor, and custom providers.",
    explored:
      "Observability for multi-provider AI workflows—understanding real spend and token pacing when bouncing across models.",
    featured: false,
  },
  {
    name: "omarchy-kids-routine-board",
    title: "Kids Routine & Chore Board",
    repo: "https://github.com/sumoward/omarchy-kids-routine-board",
    wiki: "https://github.com/sumoward/omarchy-kids-routine-board/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-kids-routine-board/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop",
    categories: ["desktop", "languages"],
    languages: ["Rust", "QML", "Omarchy Quattro"],
    description:
      "Omarchy Quattro desktop shell plugin with visual countdown rings, streaks, and a parent-PIN-protected star reward ledger.",
    explored:
      "Combining Rust logic with QML desktop UI for tactile, offline family software running directly on local hardware.",
    featured: false,
  },
  {
    name: "omarchy-kids-spelling-bee",
    title: "Kids Phonics & Spelling Bee",
    repo: "https://github.com/sumoward/omarchy-kids-spelling-bee",
    wiki: "https://github.com/sumoward/omarchy-kids-spelling-bee/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-kids-spelling-bee/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop",
    categories: ["desktop", "languages"],
    languages: ["Rust", "QML", "Offline"],
    description:
      "Offline Rust + QML Omarchy Quattro shell plugin for phonics practice and weekly spelling bees.",
    explored:
      "Offline-first educational UX and native desktop shell plugin architecture in Rust + QML.",
    featured: false,
  },
  {
    name: "fitlimit",
    title: "FitLimit",
    repo: "https://github.com/sumoward/fitlimit",
    wiki: "https://github.com/sumoward/fitlimit/wiki",
    aiLessons: "https://github.com/sumoward/fitlimit/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · Local Media",
    categories: ["browser"],
    languages: ["TypeScript", "WebCodecs", "Manifest V3"],
    description:
      "In-browser Chrome extension that shrinks images, GIFs, and videos locally to hit target upload file-size limits—with zero uploads.",
    explored:
      "Client-side media compression pipelines inside the browser so files never leave your laptop.",
    featured: false,
  },
  {
    name: "key-promoter-web",
    title: "Key Promoter Web",
    repo: "https://github.com/sumoward/key-promoter-web",
    wiki: "https://github.com/sumoward/key-promoter-web/wiki",
    aiLessons: "https://github.com/sumoward/key-promoter-web/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · Ergonomics",
    categories: ["browser"],
    languages: ["TypeScript", "Manifest V3", "Chrome Extension", "Shadow DOM"],
    description:
      "Detects mouse clicks in Gmail, GitHub, Linear, Notion, and custom sites and surfaces tapering keyboard shortcut reminders.",
    explored:
      "Bringing IDE-style keyboard fluency coaching into everyday web applications.",
    featured: false,
  },
  {
    name: "selpop",
    title: "SelPop",
    repo: "https://github.com/sumoward/selpop",
    wiki: "https://github.com/sumoward/selpop/wiki",
    aiLessons: "https://github.com/sumoward/selpop/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · Scriptable UI",
    categories: ["browser", "ai"],
    languages: ["TypeScript", "Manifest V3", "Chrome Extension", "YAML"],
    description:
      "User-scriptable text-selection action bar for Chrome (Manifest V3), inspired by PopClip / Omapop.",
    explored:
      "Extensible contextual actions directly on highlighted web text.",
    featured: false,
  },
  {
    name: "omarchy-pomodoro",
    title: "Omarchy Pomodoro",
    repo: "https://github.com/sumoward/omarchy-pomodoro",
    wiki: "https://github.com/sumoward/omarchy-pomodoro/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-pomodoro/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Shell",
    categories: ["desktop", "languages"],
    languages: ["Shell", "QML", "systemd"],
    description:
      "Lightweight shell-based Pomodoro timer crafted for the Omarchy desktop environment (Quickshell & Waybar).",
    explored:
      "Minimalist shell ergonomics and integrating persistent systemd timers into a keyboard-driven Linux workflow.",
    featured: false,
  },
  {
    name: "egg-timer-android",
    title: "Egg Timer (Android)",
    repo: "https://github.com/sumoward/egg-timer-android",
    wiki: "https://github.com/sumoward/egg-timer-android/wiki",
    aiLessons: "https://github.com/sumoward/egg-timer-android/wiki/AI-Lessons-Learned",
    surfaceLabel: "Android · Mobile",
    categories: ["mobile"],
    languages: ["Kotlin", "Jetpack Compose", "Android"],
    description:
      "Bringing the same soft/medium/hard egg timing presets from the Chrome extension over to native Android.",
    explored:
      "Comparing how the same tiny product design translates across browser and mobile platforms.",
    featured: false,
  },
  {
    name: "learn-elixir",
    title: "Learn Elixir",
    repo: "https://github.com/sumoward/learn-elixir",
    wiki: "https://github.com/sumoward/learn-elixir/wiki",
    aiLessons: "https://github.com/sumoward/learn-elixir/wiki/AI-Lessons-Learned",
    surfaceLabel: "Language Lab",
    categories: ["languages"],
    languages: ["Elixir", "MIT"],
    description:
      "A documented Elixir project designed to teach the language by demonstrating what it is genuinely good at.",
    explored:
      "Functional programming, BEAM processes, pattern matching, and using code-first documentation to internalize a new paradigm.",
    featured: false,
  },
  {
    name: "learn-c",
    title: "Learn C",
    repo: "https://github.com/sumoward/learn-c",
    wiki: "https://github.com/sumoward/learn-c/wiki",
    aiLessons: "https://github.com/sumoward/learn-c/wiki/AI-Lessons-Learned",
    surfaceLabel: "Language Lab",
    categories: ["languages"],
    languages: ["C", "MIT"],
    description:
      "Hands-on C11 arena heap allocator and guided systems lessons exploring pointers, memory layout, and sanitizers.",
    explored:
      "Going close to the metal to sharpen intuition about what higher-level runtimes abstract away.",
    featured: false,
  },
  {
    name: "learn-cpp",
    title: "Learn C++",
    repo: "https://github.com/sumoward/learn-cpp",
    wiki: "https://github.com/sumoward/learn-cpp/wiki",
    aiLessons: "https://github.com/sumoward/learn-cpp/wiki/AI-Lessons-Learned",
    surfaceLabel: "Language Lab",
    categories: ["languages"],
    languages: ["C++", "MIT"],
    description:
      "Modern C++ learning repository exploring RAII, ownership, templates, and systems abstractions.",
    explored:
      "Comparing modern C++ zero-cost abstractions against raw C11 memory management and Rust ownership.",
    featured: false,
  },
  {
    name: "rust-sample-app",
    title: "Rust Sample App",
    repo: "https://github.com/sumoward/rust-sample-app",
    wiki: "https://github.com/sumoward/rust-sample-app/wiki",
    aiLessons: "https://github.com/sumoward/rust-sample-app/wiki/AI-Lessons-Learned",
    surfaceLabel: "Language Lab",
    categories: ["languages"],
    languages: ["Rust"],
    description:
      "Sandbox repository for experimenting with Rust tooling, ownership patterns, and application structure.",
    explored:
      "Getting hands-on with Rust's compiler guarantees before building Omarchy desktop plugins.",
    featured: false,
  },
  {
    name: "Code-samples",
    title: "MSc CS Code Samples",
    repo: "https://github.com/sumoward/Code-samples",
    wiki: "https://github.com/sumoward/Code-samples/wiki",
    aiLessons: "https://github.com/sumoward/Code-samples/wiki/AI-Lessons-Learned",
    surfaceLabel: "Foundations",
    categories: ["languages"],
    languages: ["C", "C++", "Java", "Python", "PHP", "SQL"],
    description:
      "Selected programming samples written during my MSc in Computer Science Conversion.",
    explored:
      "Core CS foundations—a snapshot of where the journey started compared to where agent-assisted development is taking it.",
    featured: false,
  },
];

// Theme management
(function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("sumoward-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", initial);

  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("sumoward-theme", next);
    });
  }
})();

// Catalog filtering & rendering
(function initCatalog() {
  const grid = document.getElementById("projects-grid");
  const countEl = document.getElementById("catalog-count");
  const searchInput = document.getElementById("project-search");
  const chips = Array.from(document.querySelectorAll(".filter-chip"));

  if (!grid) return;

  let activeFilter = "all";
  let query = "";

  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function render() {
    const q = query.trim().toLowerCase();
    const filtered = PROJECTS.filter((project) => {
      const matchesFilter = activeFilter === "all" || project.categories.includes(activeFilter);
      if (!matchesFilter) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.name,
        project.surfaceLabel,
        project.description,
        project.explored,
        ...project.languages,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} public explorations`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="project-desc">No explorations matched that filter. Try clearing the search or choosing <strong>All</strong>.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const badge = p.featured ? `<span class="featured-badge">Wiki + Docs</span>` : "";
        const langs = p.languages.map((l) => `<span class="lang-pill">${escapeHtml(l)}</span>`).join("");
        const wikiLink = p.wiki
          ? `<a href="${escapeHtml(p.wiki)}" target="_blank" rel="noopener noreferrer">Wiki ↗</a>`
          : "";
        const aiLessonsLink = p.aiLessons
          ? `<a href="${escapeHtml(p.aiLessons)}" target="_blank" rel="noopener noreferrer">AI Lessons ↗</a>`
          : "";
        return `
          <article class="project-card${p.featured ? " is-featured" : ""}">
            <div class="project-top">
              <span class="project-surface">${escapeHtml(p.surfaceLabel)}</span>
              ${badge}
            </div>
            <h3 class="project-title">
              <a href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.title)}</a>
            </h3>
            <p class="project-desc">${escapeHtml(p.description)}</p>
            <p class="project-explored"><strong>What I explored:</strong> ${escapeHtml(p.explored)}</p>
            <div class="project-meta">${langs}</div>
            <div class="project-links">
              <a href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer">Repository ↗</a>
              ${wikiLink}
              ${aiLessonsLink}
            </div>
          </article>
        `;
      })
      .join("");
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";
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

  render();
})();
