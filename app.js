const PROJECTS = [
  {
    name: "dublin-ghost-buses",
    title: "Dublin Ghost Buses — Route 14 FOI Archive",
    repo: "https://github.com/sumoward/dublin-ghost-buses",
    wiki: "https://github.com/sumoward/dublin-ghost-buses/wiki",
    aiLessons: "https://github.com/sumoward/dublin-ghost-buses/wiki/AI-Lessons-Learned",
    surfaceLabel: "Open Data · FOI Archive",
    categories: ["featured", "languages"],
    languages: ["Markdown", "FOI", "Open Data", "RTPI"],
    description:
      "Dublin Bus ghost buses: public FOI archive on Route 14 — 6,656 ghost-bus complaints, 6.49% of km cancelled in 2025 vs a 2% cap, 11 RTPI audits, runtime creep. Searchable, cloneable, citable.",
    explored:
      "Publishing a year of FOI material as a citable public archive, with key findings, a timeline, a data guide and honest reporting of what the records do and do not show.",
    featured: true,
  },
  {
    name: "pi-legion-setup",
    title: "Pi Legion Swarm",
    repo: "https://github.com/sumoward/pi-legion-setup",
    wiki: "https://github.com/sumoward/pi-legion-setup/wiki",
    aiLessons: "https://github.com/sumoward/pi-legion-setup/wiki/AI-Lessons-Learned",
    surfaceLabel: "AI Agents \u00b7 WSL2 \u00b7 tmux Swarm",
    categories: ["featured", "desktop", "ai"],
    languages: ["Pi", "WSL2", "tmux", "Ollama", "Kimi"],
    description:
      "I run a local multi-agent coding swarm on my Legion: a lead Pi agent plans and reviews, workers build in isolated git worktrees, and a shell pane verifies \u2014 Kimi-first with local Qwen/Ollama fallback and a free local-only mode.",
    explored:
      "Orchestrating several coding agents on one machine without losing control: engine-enforced delegation, real worktrees, test-gated merges, and a voice/control dashboard for the tmux wall.",
    featured: true,
  },
  {
    name: "cloud-consolidator",
    title: "Cloud Consolidator",
    repo: "https://github.com/sumoward/cloud-consolidator",
    wiki: "https://github.com/sumoward/cloud-consolidator/wiki",
    aiLessons: "https://github.com/sumoward/cloud-consolidator/wiki/AI-Lessons-Learned",
    surfaceLabel: "Web UI · Cloud Migration",
    categories: ["browser", "languages"],
    languages: ["Python", "OneDrive", "Google Drive", "Dropbox"],
    description:
      "Open-source cloud-to-cloud migration and consolidation tool (OneDrive, Google Drive, Dropbox, and more) with safe deduplication and a local web UI.",
    explored:
      "Safe deduplication and verified transfers when consolidating scattered cloud photo and file archives into one place.",
    featured: false,
  },
  {
    name: "cloud-space",
    title: "Cloud Space",
    repo: "https://github.com/sumoward/cloud-space",
    wiki: "https://github.com/sumoward/cloud-space/wiki",
    aiLessons: "https://github.com/sumoward/cloud-space/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · Cloud Workspace",
    categories: ["browser", "languages"],
    languages: ["Python", "FastAPI", "Google Drive", "Dropbox"],
    description:
      "Cloud Space: one view and control panel across Google Drive, Google Photos and Dropbox — plus a local folder, an offline demo, verified copy/move transfers, exact-duplicate detection and read-only share links.",
    explored:
      "Unifying several provider APIs behind one workspace, with moves that delete the source only after the destination is read back and verified.",
    featured: false,
  },
  {
    name: "cheap-books-ie",
    title: "Cheap Books IE",
    repo: "https://github.com/sumoward/cheap-books-ie",
    wiki: "https://github.com/sumoward/cheap-books-ie/wiki",
    aiLessons: "https://github.com/sumoward/cheap-books-ie/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · Book Deals",
    categories: ["browser"],
    languages: ["JavaScript", "Node.js", "Amazon Creators API"],
    description:
      "Cheap Books IE: Amazon Ireland books under one euro, no self-published — browse, sort by price, or search by title, author, publisher or format, with a labelled fictional sample shelf when no API credentials are configured.",
    explored:
      "Explicit eligibility predicates (strictly under €1, identifiable publisher, self-publishing heuristics labelled as guesses) and URL-persisted search/sort state.",
    featured: false,
  },
  {
    name: "omarchy-profile-lock-guard",
    title: "Omarchy Profile Lock Guard",
    repo: "https://github.com/sumoward/omarchy-profile-lock-guard",
    wiki: "https://github.com/sumoward/omarchy-profile-lock-guard/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-profile-lock-guard/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop · Browser",
    categories: ["desktop", "browser"],
    languages: ["Python", "Omarchy", "Chromium"],
    description:
      "Omarchy service plugin that detects stale Chromium SingletonLock profile locks after hostname changes or VM clones, notifies which host holds the lock, and offers one-click unlock.",
    explored:
      "Diagnosing why a cloned VM's browser profile refuses to start, and making the stale-lock fix a safe one-click action.",
    featured: false,
  },
  {
    name: "omarchy-clipboard-guard",
    title: "Omarchy Clipboard Guard",
    repo: "https://github.com/sumoward/omarchy-clipboard-guard",
    wiki: "https://github.com/sumoward/omarchy-clipboard-guard/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-clipboard-guard/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop · Privacy",
    categories: ["desktop"],
    languages: ["Python", "Omarchy", "Wayland"],
    description:
      "Ephemeral session-only clipboard privacy guard for Omarchy with lock/logout wipe, secret-pattern scrubbing, and purge CLI.",
    explored:
      "Treating the clipboard as a secrets leak: session-only history, scrubbing secret patterns, and wiping on lock or logout.",
    featured: false,
  },
  {
    name: "omarchy-primary-mirror",
    title: "Omarchy Primary Mirror",
    repo: "https://github.com/sumoward/omarchy-primary-mirror",
    wiki: "https://github.com/sumoward/omarchy-primary-mirror/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-primary-mirror/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop",
    categories: ["desktop"],
    languages: ["Python", "Omarchy", "Wayland"],
    description:
      "Lightweight Wayland clipboard-to-primary selection mirror daemon for Omarchy so middle-click paste works from Electron and clipboard-only apps.",
    explored:
      "Bridging Wayland's clipboard and primary selections so middle-click paste behaves the way desktop users expect.",
    featured: false,
  },
  {
    name: "omarchy-auto-update",
    title: "Omarchy Auto Update",
    repo: "https://github.com/sumoward/omarchy-auto-update",
    wiki: "https://github.com/sumoward/omarchy-auto-update/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-auto-update/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop",
    categories: ["desktop"],
    languages: ["Python", "Omarchy", "btrfs"],
    description:
      "Opt-in scheduled and safe unattended omarchy-update plugin with battery/metered guards, pre-update btrfs snapshots, and bar status widget.",
    explored:
      "Making unattended system updates safe: opt-in scheduling, battery and metered-connection guards, and a snapshot before anything changes.",
    featured: false,
  },
  {
    name: "omarchy-idle-timeouts",
    title: "Omarchy Idle Timeouts",
    repo: "https://github.com/sumoward/omarchy-idle-timeouts",
    wiki: "https://github.com/sumoward/omarchy-idle-timeouts/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-idle-timeouts/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop",
    categories: ["desktop"],
    languages: ["Python", "Omarchy", "Quickshell", "Hyprland"],
    description:
      "Omarchy bar-widget and panel plugin for configuring idle.screensaver and idle.lock timeouts in shell.json without manual JSON edits.",
    explored:
      "Replacing hand-edited JSON config with a small panel widget that writes shell.json safely.",
    featured: false,
  },
  {
    name: "omarchy-display-modes",
    title: "Omarchy Display Modes",
    repo: "https://github.com/sumoward/omarchy-display-modes",
    wiki: "https://github.com/sumoward/omarchy-display-modes/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-display-modes/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop",
    categories: ["desktop"],
    languages: ["Python", "Omarchy", "Hyprland"],
    description:
      "SUPER+P display mode switcher overlay (Mirror, Extend, External-only, Built-in-only) and one-key monitor workspace swap for Omarchy.",
    explored:
      "Bringing the laptop SUPER+P display-mode habit to a tiling Wayland desktop, including swapping workspaces between monitors.",
    featured: false,
  },
  {
    name: "omarchy-wifi-passwords",
    title: "Omarchy Wi-Fi Passwords",
    repo: "https://github.com/sumoward/omarchy-wifi-passwords",
    wiki: "https://github.com/sumoward/omarchy-wifi-passwords/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-wifi-passwords/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop",
    categories: ["desktop"],
    languages: ["Python", "Omarchy", "NetworkManager", "Quickshell"],
    description:
      "Omarchy bar-widget and panel plugin for editing saved Wi-Fi passwords (NetworkManager profiles) without forgetting and rejoining networks.",
    explored:
      "Editing NetworkManager profiles in place so a changed Wi-Fi password does not mean forgetting and rejoining the network.",
    featured: false,
  },
  {
    name: "omarchy-devin-hud",
    title: "Omarchy Devin HUD",
    repo: "https://github.com/sumoward/omarchy-devin-hud",
    wiki: "https://github.com/sumoward/omarchy-devin-hud/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-devin-hud/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop · AI",
    categories: ["desktop", "ai"],
    languages: ["Python", "Omarchy", "Quickshell", "tmux"],
    description:
      "Persistent Omarchy Waybar/Quickshell and tmux HUD showing live Devin CLI context window usage and quota (CognitionAI/devin-cli#60).",
    explored:
      "Keeping AI-agent context-window and quota usage visible in the desktop bar and tmux instead of buried in a CLI.",
    featured: false,
  },
  {
    name: "omarchy-release-notes",
    title: "Omarchy Release Notes",
    repo: "https://github.com/sumoward/omarchy-release-notes",
    wiki: "https://github.com/sumoward/omarchy-release-notes/wiki",
    aiLessons: "https://github.com/sumoward/omarchy-release-notes/wiki/AI-Lessons-Learned",
    surfaceLabel: "Hardware · Desktop",
    categories: ["desktop"],
    languages: ["Python", "Omarchy", "Quickshell", "Hyprland"],
    description:
      "Omarchy bar-widget and panel plugin showing pre-update Omarchy release notes and user-facing/breaking change summaries before running omarchy-update.",
    explored:
      "Reading the release notes before updating, with breaking changes surfaced in the bar rather than discovered afterwards.",
    featured: false,
  },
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
    categories: ["browser", "ai"],
    languages: ["TypeScript", "Manifest V3", "Chrome Extension", "Playwright"],
    description:
      "Press Alt+Shift+F in any text field to fix spelling, grammar, and punctuation in place using your own API key (OpenAI, Anthropic, Gemini, OpenAI-compatible) or local Ollama.",
    explored:
      "On-demand MV3 scripting, formatting-preserving word diffs in contenteditable editors, and unifying cloud + local Ollama providers.",
    featured: false,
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
    name: "omarchy-plume-pr-5",
    title: "OmaPlume — Stop Idle Full-Screen Canvas Repaints (PR #5)",
    repo: "https://github.com/qempexe/omarchy-plume",
    pr: "https://github.com/qempexe/omarchy-plume/pull/5",
    issue: "https://github.com/qempexe/omarchy-plume/issues/4",
    surfaceLabel: "Upstream PR · Omarchy Plugin",
    categories: ["desktop", "upstream"],
    languages: ["QML", "JavaScript", "Omarchy Quattro"],
    description:
      "Upstream fix for qempexe/omarchy-plume#4 gating pointer tracking and overlay loading on active effects, skipping idle and static-halo software canvas repaints, and hiding empty PanelWindows from the compositor.",
    explored:
      "Eliminating 42–78% idle CPU burn in Quickshell full-screen overlays without regressing visible trail, halo, or find-cursor animations.",
    featured: false,
    upstream: true,
  },
  {
    name: "omarchy-calendar-pr-38",
    title: "Calendar for Omarchy — Configurable centerOnBar Anchoring (PR #38)",
    repo: "https://github.com/crmne/omarchy-calendar",
    pr: "https://github.com/crmne/omarchy-calendar/pull/38",
    issue: "https://github.com/crmne/omarchy-calendar/issues/31",
    surfaceLabel: "Upstream PR · Omarchy Plugin",
    categories: ["desktop", "upstream"],
    languages: ["QML", "JavaScript", "Omarchy Quattro"],
    description:
      "Upstream enhancement for crmne/omarchy-calendar#31 replacing hardcoded centerOnBar: true with a configurable boolean setting (default true) across manifest.json, Panel.qml, SettingsView.qml, and README.md.",
    explored:
      "Exposing backwards-compatible widget settings in Omarchy Quattro plugins while keeping existing bar-centering behavior intact.",
    featured: false,
    upstream: true,
  },
  {
    name: "omarchy-nexthop-pr-23",
    title: "NextHop — Hung & Zombie-Leader Daemon Recovery (PR #23)",
    repo: "https://github.com/x3me/omarchy-nexthop",
    pr: "https://github.com/x3me/omarchy-nexthop/pull/23",
    issue: "https://github.com/x3me/omarchy-nexthop/issues/22",
    surfaceLabel: "Upstream PR · Omarchy Plugin",
    categories: ["desktop", "upstream"],
    languages: ["Python", "QML", "Omarchy Quattro"],
    description:
      "Upstream fix for x3me/omarchy-nexthop#22 adding a monotonic MainLoopWatchdog, zombie-leader detection in authorized_to_retire via exact pid_start matching, and one-shot SIGKILL escalation (--force) in Service.qml.",
    explored:
      "Safe Linux /proc process-identity checks, deadlock watchdogs, and escalating stale daemon retirement without risking PID reuse.",
    featured: false,
    upstream: true,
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
  {
    name: "egg-timer-web",
    title: "Egg, exactly (Web PWA)",
    repo: "https://github.com/sumoward/egg-timer-web",
    wiki: "https://github.com/sumoward/egg-timer-web/wiki",
    aiLessons: "https://github.com/sumoward/egg-timer-web/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · Offline PWA",
    categories: ["browser"],
    languages: ["JavaScript", "PWA", "Service Worker"],
    description:
      "Installable, offline-capable Progressive Web App for soft, medium, and hard-boiled eggs with a 2-minute ice-bath timer—zero frameworks or build step.",
    explored:
      "Separating pure countdown state (timer.js) from DOM handlers and shipping a zero-build offline PWA.",
    featured: false,
  },
  {
    name: "egg-timer-site",
    title: "Egg, exactly — The Collection",
    repo: "https://github.com/sumoward/egg-timer-site",
    wiki: "https://github.com/sumoward/egg-timer-site/wiki",
    aiLessons: "https://github.com/sumoward/egg-timer-site/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · Showcase Hub",
    categories: ["browser"],
    languages: ["JavaScript", "HTML", "CSS", "JSON"],
    description:
      "Responsive static showcase hub for the multi-platform Egg, exactly series driven by a single apps.json manifest with an embedded interactive timer.",
    explored:
      "Data-driven static catalogs, automated link/schema checks, and honest release status tracking across platforms.",
    featured: false,
  },
  {
    name: "ideas",
    title: "Engineering Ideas & Token Cooperative",
    repo: "https://github.com/sumoward/ideas",
    wiki: "https://github.com/sumoward/ideas/wiki",
    aiLessons: "https://github.com/sumoward/ideas/wiki/AI-Lessons-Learned",
    surfaceLabel: "AI & Strategy",
    categories: ["ai"],
    languages: ["Markdown", "AI Governance"],
    description:
      "Engineering proposals and strategy documents featuring the Token Cooperative—pooling approved AI capacity for shared engineering work via document-driven specs.",
    explored:
      "Document-driven AI workflows, pre-implementation approval gates, and lightweight team governance for coding agents.",
    featured: false,
  },
  {
    name: "scrapper_x",
    title: "X Profile Scraper",
    repo: "https://github.com/sumoward/scrapper_x",
    wiki: "https://github.com/sumoward/scrapper_x/wiki",
    aiLessons: "https://github.com/sumoward/scrapper_x/wiki/AI-Lessons-Learned",
    surfaceLabel: "Browser · Local Automation",
    categories: ["browser", "languages"],
    languages: ["Python", "Chrome CDP"],
    description:
      "Local Python tool that attaches over Chrome DevTools Protocol (CDP) to a user-signed-in Chrome profile to export rendered X posts without storing credentials.",
    explored:
      "Credential-free CDP browser attachment, deduplicating virtualized SPA feeds, and documenting clear automation boundaries.",
    featured: false,
  },
  {
    name: "python-takehome-2",
    title: "Tic-Tac-Toe API (Python Take-Home)",
    repo: "https://github.com/sumoward/python-takehome-2",
    wiki: "https://github.com/sumoward/python-takehome-2/wiki",
    aiLessons: "https://github.com/sumoward/python-takehome-2/wiki/AI-Lessons-Learned",
    surfaceLabel: "Engineering Challenge · Python",
    categories: ["languages"],
    languages: ["Python 3.13", "FastAPI", "Pytest", "Ruff"],
    description:
      "FastAPI REST service and browser UI for Tic-Tac-Toe with easy, normal, and optimal minimax opponents, chronological move history, and strict quality gates.",
    explored:
      "Minimax game-tree optimality, FastAPI + Jinja2 ergonomics, pytest coverage thresholds, and Ruff/pre-commit automation.",
    featured: false,
  },
  {
    name: "typescript-takehome",
    title: "Interactive GDPR Data Map (TypeScript)",
    repo: "https://github.com/sumoward/typescript-takehome",
    wiki: "https://github.com/sumoward/typescript-takehome/wiki",
    aiLessons: "https://github.com/sumoward/typescript-takehome/wiki/AI-Lessons-Learned",
    surfaceLabel: "Engineering Challenge · TypeScript",
    categories: ["browser", "languages"],
    languages: ["TypeScript", "React 19", "Vite"],
    description:
      "Interactive browser-based GDPR Article 30 Data Map Visualizer grouping systems, data categories, and privacy uses in a dynamic grid.",
    explored:
      "Typed privacy-graph modeling in React 19 + TypeScript and fast interactive filtering over structured compliance metadata.",
    featured: false,
  },
  {
    name: "frontend-takehome",
    title: "Privacy Request Dashboard (Frontend)",
    repo: "https://github.com/sumoward/frontend-takehome",
    wiki: "https://github.com/sumoward/frontend-takehome/wiki",
    aiLessons: "https://github.com/sumoward/frontend-takehome/wiki/AI-Lessons-Learned",
    surfaceLabel: "Engineering Challenge · Frontend",
    categories: ["browser", "languages"],
    languages: ["TypeScript", "React", "Vite"],
    description:
      "Privacy Request Dashboard for managing user data access, deletion, and export requests built under a strict two-hour engineering challenge constraint.",
    explored:
      "Prioritizing working software and clear architectural trade-offs under tight timeboxes.",
    featured: false,
  },
  {
    name: "SDET-takehome",
    title: "DSR Workflows Test Suite (SDET)",
    repo: "https://github.com/sumoward/SDET-takehome",
    wiki: "https://github.com/sumoward/SDET-takehome/wiki",
    aiLessons: "https://github.com/sumoward/SDET-takehome/wiki/AI-Lessons-Learned",
    surfaceLabel: "Engineering Challenge · Testing",
    categories: ["languages"],
    languages: ["Python", "Playwright", "Pytest"],
    description:
      "Python and Playwright end-to-end test suite covering access and erasure Data Subject Requests across identity submission, Privacy Center, and Fides review.",
    explored:
      "Multi-environment Playwright test architecture, offline verification harnesses, and resilient E2E suite design.",
    featured: false,
  },
  {
    name: "fde-takehome",
    title: "Fides API Troubleshooting (FDPE)",
    repo: "https://github.com/sumoward/fde-takehome",
    wiki: "https://github.com/sumoward/fde-takehome/wiki",
    aiLessons: "https://github.com/sumoward/fde-takehome/wiki/AI-Lessons-Learned",
    surfaceLabel: "Engineering Challenge · API",
    categories: ["languages"],
    languages: ["Python", "Bash", "REST API"],
    description:
      "Forward Deployed Privacy Engineer solution diagnosing Fides POST/PUT system API errors with a zero-dependency Python validator, curl examples, and customer reply.",
    explored:
      "Layered payload diagnostics, safe full-replacement PUT workflows, and clear customer-facing technical writing.",
    featured: false,
  },
];

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {}
}

// Theme management
(function initTheme() {
  const root = document.documentElement;
  const saved = safeStorageGet("sumoward-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  let initial = root.getAttribute("data-theme") || saved || "classic";
  if (initial === "light") initial = "classic";
  if (initial === "dark") initial = "slate";
  if (!["classic", "weekend", "slate"].includes(initial)) initial = "classic";
  root.setAttribute("data-theme", initial);

  // The inline <head> script owns theme switching (cache-proof); just sync the picker.
  document.querySelectorAll("[data-theme-select]").forEach((s) => { s.value = initial; });
})();

// Scroll-spy active nav indicator
(function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => {
            a.classList.toggle("is-current", a.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
})();

// Catalog filtering & rendering
(function initCatalog() {
  const root = document.documentElement;
  const grid = document.getElementById("projects-grid");
  const countEl = document.getElementById("catalog-count");
  const searchInput = document.getElementById("project-search");
  const searchClear = document.getElementById("search-clear");
  const densityToggle = document.getElementById("density-toggle");
  const chips = Array.from(document.querySelectorAll(".filter-chip"));

  if (!grid) return;

  let activeFilter = "all";
  let activeTag = "";
  let query = "";

  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function syncUrl() {
    try {
      const params = new URLSearchParams();
      if (activeFilter && activeFilter !== "all") params.set("filter", activeFilter);
      if (activeTag) params.set("tag", activeTag);
      if (query.trim()) params.set("q", query.trim());
      const qs = params.toString();
      const nextUrl = qs ? `${location.pathname}?${qs}${location.hash}` : `${location.pathname}${location.hash}`;
      history.replaceState(null, "", nextUrl);
    } catch (e) {}
  }

  function syncClearButton() {
    if (searchClear && searchInput) {
      searchClear.classList.toggle("is-visible", searchInput.value.length > 0);
    }
  }

  function setActiveChip(filter) {
    activeFilter = filter;
    chips.forEach((c) => {
      const active = (c.dataset.filter || "all") === filter;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-pressed", String(active));
    });
  }

  // Append project counts to each filter chip
  chips.forEach((chip) => {
    const f = chip.dataset.filter || "all";
    const count = f === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(f)).length;
    chip.textContent = `${chip.textContent} (${count})`;
  });

  function render() {
    const q = query.trim().toLowerCase();
    const tagLower = activeTag.trim().toLowerCase();
    const filtered = PROJECTS.filter((project) => {
      const matchesFilter = activeFilter === "all" || project.categories.includes(activeFilter);
      if (!matchesFilter) return false;
      if (tagLower) {
        const hasExactTag = project.languages.some((l) => l.toLowerCase() === tagLower);
        if (!hasExactTag) return false;
      }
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
      const tagSuffix = activeTag ? ` · tag: ${activeTag} (click tag to clear)` : "";
      countEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} public explorations${tagSuffix}`;
    }

    syncClearButton();

    if (filtered.length === 0) {
      const clearTagBtn = activeTag
        ? ` <button type="button" class="lang-pill is-tag-active" data-tag="${escapeHtml(activeTag)}" aria-pressed="true">Clear tag: ${escapeHtml(activeTag)} ×</button>`
        : "";
      grid.innerHTML = `<p class="project-desc">No explorations matched that filter. Try clearing the search/tag or choosing <strong>All</strong>.${clearTagBtn}</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const badge = p.featured
          ? `<span class="featured-badge">Wiki + Docs</span>`
          : p.upstream
            ? `<span class="featured-badge">Upstream PR</span>`
            : "";
        const titleHref = p.pr || p.repo;
        const langs = p.languages
          .map((l) => {
            const isTagActive = tagLower !== "" && l.toLowerCase() === tagLower;
            return `<button type="button" class="lang-pill${isTagActive ? " is-tag-active" : ""}" data-tag="${escapeHtml(l)}" aria-pressed="${isTagActive}">${escapeHtml(l)}</button>`;
          })
          .join("");
        const prLink = p.pr
          ? `<a href="${escapeHtml(p.pr)}" target="_blank" rel="noopener noreferrer">Pull Request ↗</a>`
          : "";
        const issueLink = p.issue
          ? `<a href="${escapeHtml(p.issue)}" target="_blank" rel="noopener noreferrer">Issue ↗</a>`
          : "";
        const repoLabel = p.upstream ? "Upstream Repo ↗" : "Repository ↗";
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
              <a href="${escapeHtml(titleHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.title)}</a>
            </h3>
            <p class="project-desc">${escapeHtml(p.description)}</p>
            <p class="project-explored"><strong>What I explored:</strong> ${escapeHtml(p.explored)}</p>
            <div class="project-meta">${langs}</div>
            <div class="project-links">
              ${prLink}
              ${issueLink}
              <a href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer">${repoLabel}</a>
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
      setActiveChip(chip.dataset.filter || "all");
      syncUrl();
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      query = event.target.value || "";
      syncUrl();
      render();
    });

    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && searchInput.value) {
        searchInput.value = "";
        query = "";
        syncUrl();
        render();
      }
    });
  }

  if (searchClear && searchInput) {
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      query = "";
      syncUrl();
      render();
      searchInput.focus();
    });
  }

  // Clickable tech tags toggle exact tag filtering
  grid.addEventListener("click", (event) => {
    const pill = event.target.closest(".lang-pill");
    if (!pill) return;
    const tag = pill.dataset.tag || pill.textContent.trim();
    const isSame = activeTag.toLowerCase() === tag.toLowerCase();
    activeTag = isSame ? "" : tag;
    syncUrl();
    render();
  });

  // '/' shortcut focuses catalog search
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "/" &&
      searchInput &&
      document.activeElement !== searchInput &&
      !/INPUT|TEXTAREA/.test(document.activeElement.tagName)
    ) {
      event.preventDefault();
      searchInput.focus();
      searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  // Compact / Detailed density toggle
  if (densityToggle) {
    const savedDensity = safeStorageGet("sumoward-density") || "detailed";
    function applyDensity(mode) {
      const compact = mode === "compact";
      root.setAttribute("data-density", compact ? "compact" : "detailed");
      densityToggle.setAttribute("aria-pressed", String(compact));
      densityToggle.textContent = compact ? "Detailed" : "Compact";
    }
    applyDensity(savedDensity);
    densityToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-density") === "compact" ? "detailed" : "compact";
      safeStorageSet("sumoward-density", next);
      applyDensity(next);
    });
  }

  // Restore filter/tag/search from URL query params
  const params = new URLSearchParams(location.search);
  const urlFilter = params.get("filter");
  if (urlFilter && chips.some((c) => c.dataset.filter === urlFilter)) {
    setActiveChip(urlFilter);
  }
  const urlTag = params.get("tag");
  if (urlTag) {
    activeTag = urlTag;
  }
  const urlQ = params.get("q");
  if (urlQ && searchInput) {
    query = urlQ;
    searchInput.value = urlQ;
  }

  render();
})();

// Latest Build Log preview on homepage
(function initLatestPosts() {
  const container = document.getElementById("latest-posts-grid");
  if (!container || typeof BUILD_LOG_POSTS === "undefined") return;

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  container.innerHTML = BUILD_LOG_POSTS.slice(0, 3)
    .map(
      (post) => `
        <article class="latest-log-card">
          <div class="project-top">
            <time class="post-time mono" datetime="${escapeHtml(post.isoDate)}">${escapeHtml(post.timestamp)}</time>
            <span class="project-surface">${escapeHtml(post.tagLabel)}</span>
          </div>
          <h3><a href="blog.html#${escapeHtml(post.id)}">${escapeHtml(post.title)}</a></h3>
          <p>${escapeHtml(post.summary)}</p>
          <div class="latest-log-footer">
            <a href="blog.html#${escapeHtml(post.id)}">Read entry →</a>
          </div>
        </article>
      `
    )
    .join("");
})();
