// Live Build Log entries for https://sumoward.github.io/blog.html
// Ordered newest-first. Add new entries at the top of this array.
const BUILD_LOG_POSTS = [
  {
    id: "omarchy-marketplace-review-loop-and-display-modes-published",
    timestamp: "2026-12-14 08:35 GMT",
    isoDate: "2026-12-14T08:35:00Z",
    title: "Working Through Omarchy Marketplace Review: Display Modes Published, Three Plugins Still in the Loop",
    tagLabel: "Shipping · Workflow & Agents",
    categories: ["shipping", "workflow"],
    summary:
      "I submitted four Omarchy plugins to the marketplace and fixed the maintainer's security findings with a dynamic workflow that ran one Devin session per plugin. Display Modes is now published and verified; Auto Update, Clipboard Guard, and Primary Mirror are still in review.",
    body: [
      "Overnight, I submitted Display Modes, Auto Update, Clipboard Guard, and Primary Mirror to omacom/omarchy-plugin-marketplace (#18247–#18250). Automated validation passed on all four, and the maintainer review then left Medium-severity findings on each one. Most were concurrency problems: overlapping display changes and rollbacks, clipboard type checks and reads happening in separate transactions, Pause waiting behind clipboard I/O, and a download-only mode that refreshed the system pacman database.",
      "I used a dynamic workflow (omarchy-plugin-review-fixes) to start one child session per plugin, and each session pushed a fix with CI passing and replied on the submission. Display Modes now serializes all display changes behind a shared file lock, and it is published and maintainer-verified on omarchyplugins.com. Primary Mirror binds the MIME check and the read to a single Wayland offer and confirms the daemon's identity with a pidfd before shutdown. Clipboard Guard now reports when it fails to clear the active clipboard instead of exiting 0. Auto Update moved to checkupdates --download.",
      "Each fix led to a narrower follow-up finding: a copy that can still publish after Pause returns, the checkupdates helper running as root, and selective cleanup that can leave the stock Clipboard plugin disabled. I expected that, because a review loop on lock-and-race code works more like a conversation than a checklist. Follow-up PRs are open. Elsewhere, the Irish composers expansion for Requiem of Everything merged, and I scaffolded three new plugin repos for release notes, Wi-Fi passwords, and idle timeouts."
    ],
    highlights: [
      "Display Modes is published and maintainer-verified on the Omarchy plugin marketplace.",
      "One dynamic workflow fixed the review findings on four plugin submissions in parallel, with one child session per plugin.",
      "Primary Mirror merged fixes for selection binding, pidfd shutdown, and pause lock contention (PRs #1 and #2).",
      "Requiem of Everything PR #2 merged, adding Irish composers across V1, V2, and 5 locales.",
      "Scaffolded the next plugins: omarchy-release-notes, omarchy-wifi-passwords, and omarchy-idle-timeouts."
    ],
    links: [
      { label: "Display Modes on omarchyplugins.com", url: "https://omarchyplugins.com/plugin.html?id=sumoward.display-modes", kind: "repo" },
      { label: "Marketplace #18247 Display Modes", url: "https://github.com/omacom/omarchy-plugin-marketplace/issues/18247", kind: "repo" },
      { label: "Marketplace #18248 Auto Update", url: "https://github.com/omacom/omarchy-plugin-marketplace/issues/18248", kind: "repo" },
      { label: "Marketplace #18249 Clipboard Guard", url: "https://github.com/omacom/omarchy-plugin-marketplace/issues/18249", kind: "repo" },
      { label: "Marketplace #18250 Primary Mirror", url: "https://github.com/omacom/omarchy-plugin-marketplace/issues/18250", kind: "repo" },
      { label: "Primary Mirror PR #2", url: "https://github.com/sumoward/omarchy-primary-mirror/pull/2", kind: "repo" },
      { label: "Requiem of Everything PR #2", url: "https://github.com/sumoward/requiem-of-everything/pull/2", kind: "repo" },
      { label: "Site AI Lessons Learned", url: "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned", kind: "wiki" }
    ]
  },
  {
    id: "nordic-slate-redesign-and-upstream-oss-prs",
    timestamp: "2026-12-14 00:24 GMT",
    isoDate: "2026-12-14T00:24:00Z",
    title: "Nordic Slate Site Redesign, Accessibility Audit, and Upstream PRs to Spoor & dgm-eval",
    tagLabel: "Shipping · UX & Open Source",
    categories: ["shipping", "ux"],
    summary:
      "Shipped a full Nordic Slate light/dark redesign with WCAG AA/AAA accessibility and catalog UX upgrades on sumoward.github.io, while opening targeted upstream PRs to seb-fousse/spoor and layer6ai-labs/dgm-eval.",
    body: [
      "I gave sumoward.github.io a visual and usability overhaul in PR #13, moving to a WCAG AA/AAA-verified Nordic Slate palette across light and dark modes while keeping the Newsreader, Inter, and JetBrains Mono typography intact. Alongside the palette, I fixed brand-mark contrast in dark mode (up from 1.93:1 to 7.4:1), added non-text control borders, global :focus-visible rings, reduced-motion support, a pre-paint theme script to eliminate dark-mode flash, and proper aria-pressed toggle semantics.",
      "The exploration catalog also gained practical quality-of-life upgrades: project counts on filter chips, exact-match clickable tech tags synced to the URL query string (?filter, ?tag, ?q), a / search shortcut with Esc/clear controls, a persisted Compact/Detailed density toggle, scroll-spy nav underlines, and a restored scrollable mobile nav bar. I also aligned the site and Build Log on a consistent first-person singular voice.",
      "Outside the site, I opened two focused upstream open-source PRs: batching SQLite field-value reads in seb-fousse/spoor (#182) to cut per-record N+1 queries down to two constant queries in listThings and listLogEntries, and fixing non-square image resize crashes in SwAV, SimCLR, and MAE transforms in layer6ai-labs/dgm-eval (#17). On the Omarchy side, I also continued iterating on FMI single-station polar weather radar support in wesleygrimes/omastorm (#217)."
    ],
    highlights: [
      "Merged Nordic Slate theme, WCAG AA/AAA contrast/focus fixes, and catalog UX upgrades (clickable tags, URL sync, density toggle, / search) in sumoward.github.io#13.",
      "Opened seb-fousse/spoor#182 to batch SQLite field-value reads into 2 constant queries (verified across 524 core + 344 desktop tests).",
      "Opened layer6ai-labs/dgm-eval#17 to fix non-square image DataLoader collate errors in SwAV, SimCLR, and MAE transforms.",
      "Iterated on FMI single-station C-band polar radar support and CI fixes in wesleygrimes/omastorm#217."
    ],
    links: [
      { label: "Site Redesign PR #13", url: "https://github.com/sumoward/sumoward.github.io/pull/13", kind: "repo" },
      { label: "spoor PR #182", url: "https://github.com/seb-fousse/spoor/pull/182", kind: "repo" },
      { label: "dgm-eval PR #17", url: "https://github.com/layer6ai-labs/dgm-eval/pull/17", kind: "repo" },
      { label: "omastorm PR #217", url: "https://github.com/wesleygrimes/omastorm/pull/217", kind: "repo" },
      { label: "Site AI Lessons Learned", url: "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned", kind: "wiki" }
    ]
  },
  {
    id: "requiem-of-everything-expanded-requiems-and-proposal",
    timestamp: "2026-12-14 00:01 GMT",
    isoDate: "2026-12-14T00:01:00Z",
    title: "Contributing to Requiem of Everything: Expanded Requiem Repertoire & Liturgy/Theology Proposal",
    tagLabel: "Open Source · Classical Music",
    categories: ["shipping"],
    summary:
      "Audited thisnamewasnottaken/requiem-of-everything, expanded its Requiem repertoire with 4 composers and 9 works across V1, V2, and 5 locales, and opened an upstream proposal for Requiem liturgy, Catholic theology, Mozart's Requiem deep dive, Irish composers, and Latin/Irish Gaelic locales.",
    body: [
      "Despite its title, Requiem of Everything is a broad interactive guide to Western classical music with only 6 Requiems and a brief glossary entry. I forked the repo and staged a clean data PR adding four major Requiem composers (Michael Haydn, Luigi Cherubini, Gabriel Fauré, Maurice Duruflé) with V2 life arcs and nine canonical Requiems across both the React app and the static V2 rebuild in all five locales.",
      "Because upstream returned HTTP 404 on cross-fork PR creation, I staged the PR on sumoward/requiem-of-everything#1 and linked it directly from upstream Issue #97 alongside proposals for a Latin Requiem liturgy & Catholic theology guide, a Mozart Requiem deep dive, missing Irish composers (Field, Stanford, O'Carolan, Boyle), and Latin/Irish Gaelic locales."
    ],
    highlights: [
      "Added 4 Requiem composers (M. Haydn, Cherubini, Fauré, Duruflé) and 9 canonical Requiems across V1, V2, and 5 locales (55 composers, 205 works).",
      "All lint, type-check, 213 Vitest unit tests, strict i18n, and V2 life/nationality validators passed.",
      "Opened upstream proposal Issue #97 for Requiem liturgy/theology, Mozart Requiem deep dive, Irish composers, and Latin/Irish Gaelic locales."
    ],
    links: [
      { label: "Fork PR #1", url: "https://github.com/sumoward/requiem-of-everything/pull/1", kind: "repo" },
      { label: "Upstream Issue #97", url: "https://github.com/thisnamewasnottaken/requiem-of-everything/issues/97", kind: "repo" },
      { label: "Site AI Lessons Learned", url: "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned", kind: "wiki" }
    ]
  },
  {
    id: "automations-dynamic-workflows-and-devin-tooling",
    timestamp: "2026-12-13 23:15 GMT",
    isoDate: "2026-12-13T23:15:00Z",
    title: "Automations Take Over: 109 Public Repos, Dynamic Workflows, and Building Devin Tooling",
    tagLabel: "Shipping · Automations",
    categories: ["shipping", "workflow"],
    summary:
      "In a six-hour evening sprint, the lab jumped from 98 to 109 public repositories—driven less by one-off prompts and more by Devin Automations and Dynamic Workflows running in parallel.",
    body: [
      "Earlier today the portfolio stood at 98 public repos. By 23:15 GMT it reached 109 public repos (141 total). The shift wasn't typing faster—it was moving from single interactive threads to scheduled automations and multi-session workflows that scout opportunities, scaffold repos, and open PRs in parallel.",
      "Two automations stood out immediately. A Dynamic Workflow monitoring Omarchy plugin opportunities spun up four brand-new desktop plugins (clipboard guard, display modes, auto-update, and primary mirror) alongside upstream PRs. In parallel, a Devin build-opportunities automation pushed three Devin ecosystem tools: devin-media-mcp, omarchy-devin-hud, and devin-db-prune.",
      "I also shipped cloud-consolidator for cloud storage migration, enabled org-wide GitHub Sponsors via sumoward/.github, and merged more than 20 maintenance PRs adding CI workflows, Dependabot configs, release pipelines, and README badges across the lab."
    ],
    highlights: [
      "+11 new public repositories shipped between 17:25 and 23:15 GMT.",
      "4 new Omarchy plugins + 2 upstream PRs orchestrated via a single Dynamic Workflow.",
      "3 new Devin ecosystem tools pushed: devin-media-mcp, omarchy-devin-hud, and devin-db-prune.",
      "Starting this live Build Log on sumoward.github.io so insights, new builds, and upstream contributions are shared as they happen."
    ],
    links: [
      { label: "omarchy-devin-hud", url: "https://github.com/sumoward/omarchy-devin-hud", kind: "repo" },
      { label: "devin-media-mcp", url: "https://github.com/sumoward/devin-media-mcp", kind: "repo" },
      { label: "devin-db-prune", url: "https://github.com/sumoward/devin-db-prune", kind: "repo" },
      { label: "cloud-consolidator", url: "https://github.com/sumoward/cloud-consolidator", kind: "repo" },
      { label: "Site AI Lessons Learned", url: "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned", kind: "wiki" }
    ]
  },
  {
    id: "mid-flight-reflections-bots-pricing-and-tracking-threads",
    timestamp: "2026-12-13 17:30 GMT",
    isoDate: "2026-12-13T17:30:00Z",
    title: "Mid-Flight Reflections: Bots, Pricing Tiers, and Keeping Track Across Threads",
    tagLabel: "Reflections · UX & Friction",
    categories: ["reflections", "ux", "workflow"],
    summary:
      "Stepping back to record honest product feedback for the Devin team: what feels genuinely great, where multi-session organization breaks down, and the pricing gap around Bots.",
    body: [
      "When you run dozens of parallel threads across a week, the biggest bottleneck stops being code generation—it becomes knowing where everything stands. After hitting a quota pause or returning later, it is too easy to start a fresh chat instead of resuming the original one. Session tags filter the sidebar, but what I really want is a visual project/folder grouping of threads directly in the UI.",
      "I also love persistent Bots—I use one bot (Paul) constantly as a general-purpose hub—but I suspect I'm underusing them by not splitting Bots across areas of expertise. On pricing, there is a noticeable gap: Bots are restricted to Max ($200/mo) for individuals (or Teams at $80/mo plus on-demand), and a mid-tier individual plan with Bots would be a welcome middle ground.",
      "Small UX details matter too: when closing multiple open tabs in the browser UI, Devin surfaced a subtle hint that I could mass-close them. Thoughtful touches like that make heavy daily usage noticeably smoother."
    ],
    highlights: [
      "Feature wish: visual project/folder grouping for sessions in the UI, beyond sidebar tag filters.",
      "Pricing wish: a mid-tier individual plan that includes persistent Bots.",
      "Workflow question: best practices for specializing multiple Bots vs. using one all-purpose Bot (Paul).",
      "Nice UX touch: the browser UI's mass-close tabs hint when cleaning up many open tabs."
    ],
    links: [
      { label: "GitHub Profile (@sumoward)", url: "https://github.com/sumoward", kind: "repo" },
      { label: "Grocery List AI Lessons", url: "https://github.com/sumoward/grocery-list-android/wiki/AI-Lessons-Learned", kind: "wiki" },
      { label: "Site AI Lessons Learned", url: "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned", kind: "wiki" }
    ]
  },
  {
    id: "crossing-surfaces-chrome-omarchy-android-and-permissions",
    timestamp: "2026-12-12 16:00 GMT",
    isoDate: "2026-12-12T16:00:00Z",
    title: "Crossing Surfaces: Chrome Extensions, Omarchy Rust+QML Plugins, and Permission Friction",
    tagLabel: "Shipping · UX & Friction",
    categories: ["shipping", "ux"],
    summary:
      "Pushing from single-repo prototypes into full multi-surface families—Chrome MV3 extensions, Linux desktop plugins, native Android apps, and deliberate language labs—while noting where mobile and permissions add friction.",
    body: [
      "Working alongside coding agents lowers the activation energy for jumping across completely different stacks in the same afternoon. Over the last couple of days I shipped submit-ready Chrome Manifest V3 extensions (byok-text-fixer, ai-quota-dashboard, selpop, fitlimit, key-promoter-web), Omarchy Quattro desktop plugins in Rust and QML (meeting HUD, kids routine board, phonics spelling bee, Pomodoro), and guided language showcases in C, C++, and Elixir.",
      "On my laptop, Devin feels very powerful—especially paired with other local tools I enjoy like Muse and Antigravity. Two practical friction points stood out, though: first, I end up relying on the bypass permissions setting quite a bit because stricter modes prompt for too much manual interaction, especially during PowerShell coding workflows.",
      "Second, I really miss having a native Devin Android app. On the laptop the workflow flies; away from the desk on Android, I feel stranded."
    ],
    highlights: [
      "Shipped 6 Chrome MV3 extensions, 4 Omarchy Quattro plugins, and guided learn-c / learn-cpp / learn-elixir repos.",
      "Every showcase repo now pairs working code with a GitHub Wiki and an AI Lessons Learned page.",
      "Friction: stricter permission modes ask too often during PowerShell/coding loops, pushing me toward bypass permissions.",
      "Top mobile request: a native Devin Android app to match the power of the laptop experience."
    ],
    links: [
      { label: "BYOK Text Fixer AI Lessons", url: "https://github.com/sumoward/byok-text-fixer/wiki/AI-Lessons-Learned", kind: "wiki" },
      { label: "Meeting HUD AI Lessons", url: "https://github.com/sumoward/omarchy-meeting-hud/wiki/AI-Lessons-Learned", kind: "wiki" },
      { label: "BillSplit AI Lessons", url: "https://github.com/sumoward/bill-splitter/wiki/AI-Lessons-Learned", kind: "wiki" },
      { label: "Egg Timer Chrome AI Lessons", url: "https://github.com/sumoward/egg-timer-chrome/wiki/AI-Lessons-Learned", kind: "wiki" }
    ]
  },
  {
    id: "setting-up-the-bench-voice-threads-and-paul",
    timestamp: "2026-12-10 18:00 GMT",
    isoDate: "2026-12-10T18:00:00Z",
    title: "Setting Up the Bench: Voice Interaction, Multi-Threaded Work, and One Persistent Bot",
    tagLabel: "Workflow & Agents · Origin",
    categories: ["workflow", "reflections"],
    summary:
      "How this public learning lab started: pairing voice interaction, multi-threaded sessions, local laptop configuration, and Google Docs integration to turn curiosity into working software.",
    body: [
      "This GitHub account started as an open play area to see what happens when one curious developer works hand-in-hand with modern AI agents. Instead of betting everything on one big app, the idea was to modernize old repositories, explore 60+ programming languages, and build small, free, privacy-respecting tools across desktop, phone, and browser.",
      "Right away, a few things about Devin clicked. Voice interaction makes it effortless to think out loud and steer work without breaking flow. The multi-threaded model lets several independent tasks move forward at once while staying responsive and high quality.",
      "Beyond code, connecting Google Workspace (Docs, Drive) turned out to be surprisingly valuable—drafting emails and packaging documents alongside code works smoothly. And being able to configure and run things directly on my own laptop ties the cloud sessions back to everyday computing."
    ],
    highlights: [
      "Voice interaction + multi-threaded sessions immediately stood out as core strengths.",
      "Google Docs integration made email drafting and document packaging genuinely useful.",
      "Modernized legacy repos and kicked off the 12-repo multi-platform egg-timer suite and 61 learn-* language repos.",
      "Established lab principles: free, local-first, zero ads, zero tracking, and public AI Lessons Learned wikis."
    ],
    links: [
      { label: "Omarchy Dev VM AI Lessons", url: "https://github.com/sumoward/omarchy-dev-vm/wiki/AI-Lessons-Learned", kind: "wiki" },
      { label: "Egg Timer Chrome", url: "https://github.com/sumoward/egg-timer-chrome", kind: "repo" },
      { label: "All Public Repos", url: "https://github.com/sumoward?tab=repositories", kind: "repo" }
    ]
  }
];
