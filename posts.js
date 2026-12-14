// Live Build Log entries for https://sumoward.github.io/blog.html
// Ordered newest-first. Add new entries at the top of this array.
// Voice: first person singular ("I"/"my") by default; keep "we" only for
// direct quotes, family/household, reader-inclusive phrasing, or genuine
// co-authorship.
// After editing, run: python3 scripts/generate_blog.py
// (regenerates blog/<slug>.html pages, feed.xml, sitemap.xml, robots.txt)
const BUILD_LOG_POSTS = [
  {
    id: "dublin-ghost-buses-foi-archive-and-omarchy-hardening",
    timestamp: "2026-12-14 12:24 GMT",
    isoDate: "2026-12-14T12:24:00Z",
    title: "Publishing the Dublin Ghost Buses FOI Archive, Omarchy Hardening Merges, and Billing Self-Service Friction",
    tagLabel: "Shipping · Civic Data & UX",
    categories: ["shipping", "ux", "reflections"],
    summary:
      "I published sumoward/dublin-ghost-buses—a public, cloneable NTA Freedom of Information archive on Dublin Bus Route 14—merged three Omarchy Marketplace security hardening PRs, and logged a billing self-service gap in Devin.",
    body: [
      "My biggest non-software release yet went live in sumoward/dublin-ghost-buses: a searchable, citable archive of five Freedom of Information requests to Ireland's National Transport Authority (NTA) covering Dublin Bus Route 14 \"ghost buses.\" The repo bundles decision letters, schedules of records, performance workbooks, 11 quarterly RTPI accuracy audits (Q1 2023–Q4 2025), 32 email threads, and a Master Collated Dossier flagging 15 inconsistencies across released records so journalists, TDs, and researchers can recompute every headline figure directly from the raw data.",
      "In the repo's AI-Lessons-Learned.md, I documented where agents genuinely helped versus where human judgment had to stay in charge. AI excelled at collating scattered folders, spotting contradictions across decision letters and workbooks, deduplicating packs, and running pre-publication PII scans—but strategy, primary verification, redaction calls, and every external letter remained strictly human-owned: use AI for collation and inconsistency-spotting, not for truth.",
      "On the desktop side, I merged three Omarchy Marketplace review-response PRs—removing a broad sudoers rule in omarchy-auto-update (#2), coordinating final primary writes under state_lock in omarchy-primary-mirror (#4), and persisting recovery records after interrupted syncs in omarchy-clipboard-guard (#4)—alongside merging omarchy-profile-lock-guard (#1). I also logged a fresh Devin UX friction point: Devin still cannot interact with its own billing mechanism for routine self-service like cancelling, changing plans or profiles, or updating payment methods."
    ],
    highlights: [
      "Published sumoward/dublin-ghost-buses with 5 NTA FOI case files, 11 quarterly RTPI audits, 32 email threads, raw performance workbooks, and a 15-point inconsistency dossier.",
      "Documented civic-campaign AI guardrails in AI-Lessons-Learned.md: agents handle collation, cross-referencing, and PII scanning while humans own verification, redaction, and external claims.",
      "Merged Omarchy Marketplace hardening PRs across omarchy-auto-update#2, omarchy-primary-mirror#4, omarchy-clipboard-guard#4, and omarchy-profile-lock-guard#1.",
      "Logged a Devin self-service friction gap: account billing changes (cancellation, plan/profile updates, payment methods) still cannot be handled through Devin itself."
    ],
    links: [
      { label: "Dublin Ghost Buses Archive", url: "https://github.com/sumoward/dublin-ghost-buses", kind: "repo" },
      { label: "FOI AI Lessons Learned", url: "https://github.com/sumoward/dublin-ghost-buses/blob/main/AI-Lessons-Learned.md", kind: "wiki" },
      { label: "omarchy-auto-update PR #2", url: "https://github.com/sumoward/omarchy-auto-update/pull/2", kind: "repo" },
      { label: "omarchy-primary-mirror PR #4", url: "https://github.com/sumoward/omarchy-primary-mirror/pull/4", kind: "repo" },
      { label: "omarchy-clipboard-guard PR #4", url: "https://github.com/sumoward/omarchy-clipboard-guard/pull/4", kind: "repo" },
      { label: "Site AI Lessons Learned", url: "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned", kind: "wiki" }
    ]
  },
  {
    id: "omarchy-profile-lock-guard-plugin",
    timestamp: "2026-12-14 10:10 GMT",
    isoDate: "2026-12-14T10:10:00Z",
    title: "Shipping Omarchy Profile Lock Guard for Stale Chromium SingletonLock Recovery",
    tagLabel: "Shipping · Omarchy Plugin",
    categories: ["shipping"],
    summary:
      "Built sumoward/omarchy-profile-lock-guard, an Omarchy Quattro bar-widget and background watcher plugin that catches stale Chromium/Electron SingletonLock files after hostname changes or VM clones and offers one-click unlock.",
    body: [
      "After triaging Omarchy plugin opportunities and confirming that omarchy-meeting-hud's bar.shell.serviceFor() usage is unaffected on Omarchy 4.5 and 4.6, I built omarchy-profile-lock-guard to solve the silent exit-21 Chromium launch failure described in omacom/omarchy#22352.",
      "The plugin scans Chromium, Electron, and Flatpak profile directories without following symlinks, verifies SingletonSocket liveness via non-blocking AF_UNIX connect, blocks accidental unlocks on NFS/CIFS/SSHFS mounts, sends interactive notify-send notifications with an Unlock action, and resets failed omarchy-browser-prewarm.service units after recovery."
    ],
    highlights: [
      "Built stdlib-only Python 3 CLI + watcher daemon with remove and atomic repoint unlock modes, AF_UNIX socket liveness checks, and /proc/mounts network-FS guards.",
      "Built Qt 6.12-safe ProfileLockGuard.qml bar widget with per-profile Unlock, Unlock All, Scan, watcher/Flatpak/auto-unlock toggles, and managed systemd user service install.",
      "Added 17 unit and static-validation tests covering hyphenated hostnames, live sockets, network filesystems, notification action callbacks, and systemd unit ownership."
    ],
    links: [
      { label: "Profile Lock Guard PR #1", url: "https://github.com/sumoward/omarchy-profile-lock-guard/pull/1", kind: "repo" },
      { label: "Upstream Discussion #22352", url: "https://github.com/omacom/omarchy/discussions/22352", kind: "repo" },
      { label: "Site AI Lessons Learned", url: "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned", kind: "wiki" }
    ]
  },
  {
    id: "upstream-omarchy-plugin-fixes-plume-calendar-nexthop",
    timestamp: "2026-12-14 10:08 GMT",
    isoDate: "2026-12-14T10:08:00Z",
    title: "Upstream Omarchy Plugin PRs: OmaPlume, Calendar for Omarchy, and NextHop",
    tagLabel: "Open Source · Omarchy Plugins",
    categories: ["shipping"],
    summary:
      "Opened three upstream PRs across Omarchy shell plugins to stop OmaPlume's idle full-screen canvas repaint loop, make Calendar for Omarchy's centerOnBar popup anchoring configurable, and recover hung zombie-leader NextHop daemons.",
    body: [
      "I audited four open Omarchy plugin issues and shipped targeted upstream pull requests for every unfixed bug. In qempexe/omarchy-plume (#5, fixing #4), I gated pointer tracking and overlay loading on active effects, added Paint.needsDraw and static-halo skipping so idle screens stop repainting full-screen software canvases, and hid empty PanelWindows from the compositor.",
      "In crmne/omarchy-calendar (#38, fixing #31), I replaced the hardcoded centerOnBar: true on KeyboardPanel with a configurable boolean setting (default true) across manifest.json, Panel.qml, SettingsView.qml, and README.md so off-center bar placements can anchor under the icon.",
      "Checking SirJul1337/omarchy-lock-explorer (#100) and x3me/omarchy-nexthop (#17) showed both had already been fixed upstream on main (in v2.1.0 and v0.2.72 respectively) with their issues left open. In x3me/omarchy-nexthop (#23, fixing #22), I addressed the unfixed zombie-leader daemon hang by adding a monotonic MainLoopWatchdog, teaching authorized_to_retire to identify zombie python leaders via exact pid_start matching, and escalating once per pid from SIGTERM to SIGKILL."
    ],
    highlights: [
      "Opened qempexe/omarchy-plume#5 to stop idle full-screen canvas repaints and unload unused overlays (all 5 test suites passing).",
      "Opened crmne/omarchy-calendar#38 to expose configurable centerOnBar popup anchoring (verified across 5 timezones).",
      "Opened x3me/omarchy-nexthop#23 to recover hung/zombie-leader daemons via MainLoopWatchdog and SIGKILL escalation (591 tests passing).",
      "Verified SirJul1337/omarchy-lock-explorer#100 and x3me/omarchy-nexthop#17 are already fixed on upstream main."
    ],
    links: [
      { label: "omarchy-plume PR #5", url: "https://github.com/qempexe/omarchy-plume/pull/5", kind: "repo" },
      { label: "omarchy-calendar PR #38", url: "https://github.com/crmne/omarchy-calendar/pull/38", kind: "repo" },
      { label: "omarchy-nexthop PR #23", url: "https://github.com/x3me/omarchy-nexthop/pull/23", kind: "repo" },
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
