// Live Build Log entries for https://sumoward.github.io/blog.html
// Ordered newest-first. Add new entries at the top of this array.
// Voice: first person singular ("I"/"my") by default; keep "we" only for
// direct quotes, family/household, reader-inclusive phrasing, or genuine
// co-authorship.
// After editing, run: python3 scripts/generate_blog.py
// (regenerates blog/<slug>.html pages, feed.xml, sitemap.xml, robots.txt)
const BUILD_LOG_POSTS = [

{
  "id": "pi-swarm-factory-mode-spot-ghost-buses-and-ruby-cli",
  "timestamp": "2026-12-21 16:26 GMT",
  "isoDate": "2026-12-21T16:26:00Z",
  "title": "Pi Swarm Factory Mode, Spot Ghost Buses Prototype, and Ruby Book Bargain CLI",
  "tagLabel": "Shipping",
  "categories": [
    "shipping",
    "workflow"
  ],
  "summary": "Merged the Pi Swarm self-improvement roadmap and supervised Factory mode in pi-legion-setup (with CLI proxy routing and an Omarchy bar widget queued next), launched the Spot Ghost Buses one-tap PWA prototype, added eight weather/time FOI charts in dublin-ghost-buses, and shipped a Day 5 Ruby CLI gem in learn-ruby.",
  "body": [
    "Two more core slices merged into sumoward/pi-legion-setup this afternoon. PR #28 landed the 19-step self-enhancing swarm roadmap (docs/ROADMAP.md), a CPU-to-24 GB VRAM hardware tier guide (docs/HARDWARE-MODEL-TIERS.md), and swarm-history/hardware.py for local GPU/VRAM/RAM tier detection (4/4 tests). Right behind it, PR #29 merged supervised Factory mode (swarm-history/factory.py, 13/13 tests): 2 to 3 parallel features in isolated git worktrees with file-ownership conflict checks, free local workers by default, explicit per-run and daily cost caps plus a kill switch for optional paid leads, an eval-gated merge queue requiring named approval, build-ledger recording, and a factory summary in /api/status.",
    "Two follow-up PRs are now queued on pi-legion-setup for review: PR #30 adds a localhost CLI proxy policy layer (swarm-history/cli_proxy.py, 25/25 tests) that enforces provider terms in code by blocking subscription-OAuth proxying and keeping direct fallbacks, and PR #31 adds a strictly read-only Omarchy Quickshell bar widget, FT-themed panel, and bin/omarchy-pi-swarm CLI (17/17 tests, pending Dell verification).",
    "On the Dublin Bus project, I opened sumoward/spot-ghost-buses (264305c) with a one-tap offline-first PWA prototype (index.html, manifest.webmanifest, sw.js, llms.txt, assets/stencil.svg) that saves a usual route/stop/direction on-device and logs a ghost bus with optional GPS, a 10-second Undo, CSV export, and an agent one-line format, alongside docs/BUILD-SPEC.md for a €0/month Cloudflare Pages + Workers + D1 + Turnstile backend. In sumoward/dublin-ghost-buses (5f68236), I fixed the route-graphics Pages layout and added charts 16 through 23 covering weather correlations, winter weather bins, and weekday/month/hour patterns. Rounding out the afternoon, sumoward/learn-ruby (63a574b) picked up Day 5: the book-bargain-hunter CLI gem with CSV/HTML/JSON parsers, an RSpec suite, and wiki pages."
  ],
  "highlights": [
    "pi-legion-setup #28 & #29 (merged): 19-step free/local swarm roadmap, hardware tier detector (4/4 tests), and supervised Factory mode with worktree isolation, spend caps/kill switch, and an eval-gated merge queue (13/13 tests).",
    "pi-legion-setup #30 & #31 (open for review): localhost CLI proxy policy layer with code-enforced provider terms checks (25/25 tests) and a read-only Omarchy Quickshell bar widget/panel + CLI (17/17 tests, pending Dell verification).",
    "sumoward/spot-ghost-buses (new repo, 264305c): one-tap on-device PWA prototype for Dublin ghost-bus reporting plus a €0/month Cloudflare Pages/Workers/D1/Turnstile build spec.",
    "dublin-ghost-buses (5f68236) & learn-ruby (63a574b): expanded FOI graphics to 23 charts with weather and time-pattern analysis, and shipped the Day 5 book-bargain-hunter Ruby CLI gem with RSpec tests."
  ],
  "links": [
    {
      "label": "sumoward/pi-legion-setup #28",
      "url": "https://github.com/sumoward/pi-legion-setup/pull/28",
      "kind": "external"
    },
    {
      "label": "sumoward/pi-legion-setup #29",
      "url": "https://github.com/sumoward/pi-legion-setup/pull/29",
      "kind": "external"
    },
    {
      "label": "sumoward/spot-ghost-buses",
      "url": "https://github.com/sumoward/spot-ghost-buses",
      "kind": "external"
    },
    {
      "label": "sumoward/dublin-ghost-buses",
      "url": "https://github.com/sumoward/dublin-ghost-buses",
      "kind": "external"
    },
    {
      "label": "sumoward/learn-ruby",
      "url": "https://github.com/sumoward/learn-ruby",
      "kind": "external"
    },
    {
      "label": "Site AI Lessons Learned",
      "url": "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned",
      "kind": "wiki"
    }
  ]
},

{
  "id": "dublin-bus-all-route-graphics-and-learn-typescript-hardening",
  "timestamp": "2026-12-21 12:25 GMT",
  "isoDate": "2026-12-21T12:25:00Z",
  "title": "Dublin Bus All-Route FOI Graphics and learn-typescript Hardening",
  "tagLabel": "Shipping",
  "categories": [
    "shipping",
    "workflow"
  ],
  "summary": "Published a 15-chart all-route comparison pack, raw CSV extractions, and GitHub Pages index in dublin-ghost-buses, and merged a review-hardening PR in learn-typescript covering manifest validation, CLI safety, real CI, type-checked lessons, and wiki docs.",
  "body": [
    "In sumoward/dublin-ghost-buses, I pushed commits c84a6f1 and 82117ac adding an all-route comparison graphics pack under docs/route-graphics-2026-12-21/: 15 FT-styled SVG charts, reproducible Python build scripts (build_graphics.py and build_all_routes.py), tidy CSVs, methodology caveats, and a GitHub Pages index. Parsing the raw RTPI departure-coding sheets across 11 quarterly Tracsis workbooks yielded 14,462 coded rows across 112 routes (42 with n>=100), alongside extracted PDF tables covering 108 low-frequency punctuality routes, 123 lost-km reliability routes, and 22 high-frequency EWT routes.",
    "The cross-route numbers sharpen the Route 14 picture rather than flattening it. On RTPI ghost and no-show rates (n>=100), Route 145 sits worst at 12.7% (35/275, concentrated at stops 747 and 770) while Route 14's sampled audit rate is 1.55% (10/646, rank 29/42). On lost kilometres and excess waiting time, however, Route 14 failed 23/26 periods (mean 4.18%, 6th worst) and 24/26 EWT periods (mean 1.88 min vs 1.40 MPS), with the second-worst actual AM-peak slowdown (+9.38 min Dundrum to Kilmore). Publishing the raw reconciliation CSVs and caveats next to the SVGs keeps every claim auditable.",
    "On the coding-lab side, sumoward/learn-typescript PR #1 merged after a review pass on the omarchy-plugin-validator sample app. Manifest validation in src/manifest.ts now rejects non-relative or path-escaping entry points, invalid SemVer, and non-HTTP(S) homepages; src/cli.ts restricts previews to regular non-symlink PNGs, escapes terminal control characters, and preserves accurate exit codes across mixed batches. Staged CI docs were replaced by a live .github/workflows/ci.yml on Node 22 and 24 with Vitest upgraded to clear three dev-dependency advisories (43/43 tests passing, npm audit clean), alongside type-checked lessons/ and six wiki/ pages."
  ],
  "highlights": [
    "dublin-ghost-buses (c84a6f1, 82117ac): 15 FT-styled SVG charts, build_graphics.py and build_all_routes.py, tidy CSVs, methodology caveats, and a GitHub Pages index under docs/route-graphics-2026-12-21/.",
    "All-route FOI extraction covers 14,462 raw RTPI rows across 112 routes (42 with n>=100), 108 low-frequency punctuality routes, 123 lost-km routes, and 22 high-frequency EWT routes.",
    "learn-typescript #1 (merged): strict manifest validation in src/manifest.ts, regular-file PNG and terminal-escaping CLI hardening in src/cli.ts, and live Node 22/24 GitHub Actions CI (43/43 tests, 0 npm audit advisories).",
    "Added type-checked TypeScript lessons/ (narrowing, discriminated unions, generics, mapped/conditional types, type predicates, satisfies) and six wiki/ pages to learn-typescript."
  ],
  "links": [
    {
      "label": "sumoward/dublin-ghost-buses",
      "url": "https://github.com/sumoward/dublin-ghost-buses",
      "kind": "external"
    },
    {
      "label": "All-Route Graphics Pack (21 Dec 2026)",
      "url": "https://github.com/sumoward/dublin-ghost-buses/tree/main/docs/route-graphics-2026-12-21",
      "kind": "external"
    },
    {
      "label": "sumoward/learn-typescript #1",
      "url": "https://github.com/sumoward/learn-typescript/pull/1",
      "kind": "external"
    },
    {
      "label": "Site AI Lessons Learned",
      "url": "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned",
      "kind": "wiki"
    }
  ]
},

{
  "id": "pi-swarm-t3-status-api-and-build-model-ledger",
  "timestamp": "2026-12-21 08:27 GMT",
  "isoDate": "2026-12-21T08:27:00Z",
  "title": "Pi Swarm T3 Status API and Build/Model Ledger",
  "tagLabel": "Shipping",
  "categories": [
    "shipping",
    "workflow"
  ],
  "summary": "Two visibility slices merged into pi-legion-setup: a read-only T3-compatible status API with strict frozen-candidate PR gating, and an append-only build/model ledger tracking what the swarm built and whether it ran on a free, local, subscription, or paid lane.",
  "body": [
    "In my last post I noted that I still wanted one clear status view for my local Pi swarm without trusting vague completion claims. The first concrete slice landed in pi-legion-setup PR #26: swarm-history/status.py serves a versioned (schemaVersion 1) read-only GET/HEAD /api/status and /api/health endpoint on 127.0.0.1:8791 by default, guarded to loopback or Tailscale binds only with Host validation and 405 on other verbs. It reads ~/pi-queue and ~/code/.swarm into allowlisted, secret-redacted fields with no prompts, raw payloads, or local paths, fails visible as unknown or blocked on malformed state, and keeps prReady tied to the pi_handoff frozen-candidate gate so queue done stays distinct from PR-ready.",
    "This morning PR #27 merged right behind it, adding swarm-history/build_ledger.py to answer a question I keep asking across free and paid lanes: what was actually built, and by which model and provider? Instead of duplicating telemetry, it merges existing ~/pi-logs/cost-ledger.jsonl turn rows, ~/pi-queue receipts, and eval results without double-counting the same task, alongside an append-only ~/pi-logs/build-ledger.jsonl for explicit artifact records. Each entry classifies its lane as free, local, subscription, paid, or unknown, keeping unknown cost as null and letting any positive cost override a free label. It ships with a CLI, a /ledger page and /api/ledger endpoint on port 8792, a buildLedger summary inside the T3 status payload, and an idempotent backfill for verified PRs #23 to #26.",
    "Three follow-up PRs are now queued on pi-legion-setup for review: Eval v2 with a harder suite, warmup gate, and sandboxed dispatch (#25), a roadmap for free and local Pi Swarm self-improvement (#28), and Factory mode for supervised multi-feature runs with free workers and an eval-gated merge queue (#29). The pieces are starting to connect into a ledger I can inspect rather than guess at, with every merge still gated by me."
  ],
  "highlights": [
    "pi-legion-setup #26 (merged): read-only T3-compatible /api/status and /api/health on 127.0.0.1:8791 with loopback/Tailscale bind guard, Host validation, allowlisted secret-redacted fields, fail-visible malformed state, and frozen-candidate prReady gating (10/10 unit tests).",
    "pi-legion-setup #27 (merged): append-only build/model ledger (~/pi-logs/build-ledger.jsonl) deduplicating cost-ledger turns, queue receipts, and eval results across free/local/subscription/paid/unknown lanes, with /ledger UI and /api/ledger on :8792 and T3 status summary (18/18 staging tests).",
    "Backfilled verified pi-legion-setup PRs #23 to #26 with explicit provenance and unknown-cost preservation rather than fabricated $0 figures.",
    "Three follow-up PRs queued for review on pi-legion-setup: Eval v2 (#25), self-enhancing swarm roadmap (#28), and Factory mode (#29)."
  ],
  "links": [
    {
      "label": "sumoward/pi-legion-setup #26",
      "url": "https://github.com/sumoward/pi-legion-setup/pull/26",
      "kind": "external"
    },
    {
      "label": "sumoward/pi-legion-setup #27",
      "url": "https://github.com/sumoward/pi-legion-setup/pull/27",
      "kind": "external"
    },
    {
      "label": "sumoward/pi-legion-setup #29",
      "url": "https://github.com/sumoward/pi-legion-setup/pull/29",
      "kind": "external"
    },
    {
      "label": "Site AI Lessons Learned",
      "url": "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned",
      "kind": "wiki"
    }
  ]
},

{
  "id": "shared-space-for-my-ais-work-in-progress",
  "timestamp": "2026-12-20 22:40 GMT",
  "isoDate": "2026-12-20T22:40:00Z",
  "title": "A Shared Space for My AIs, Still a Work in Progress",
  "tagLabel": "AI Tooling · Agents · Workflow",
  "categories": [
    "workflow",
    "reflections"
  ],
  "summary": "I use several AIs for different jobs, so I built a shared Drive folder, Markdown handoffs, diaries, registries, and GitHub review gates to stop myself becoming the message bus. It works, after a fashion, and the difficulties are the interesting part.",
  "body": [
    "I do not use one AI assistant. I use Muse as my personal and voice layer, Devin for cloud coding and automations, Antigravity on my desktop machines, GitHub Copilot and OpenCode as additional coding surfaces, T3 Code as an emerging control surface, and a local Pi swarm on my Legion for free execution on my own GPU. Each system is good at a different job. Each system also has a partial memory, a different sign-in, a different quota, and a different idea of what files it can see.",
    "The problem arrived quickly: I became the message bus. I copied context from one window to another, repeated standing rules, and tried to remember which AI had produced which branch, report, dashboard, or scheduled job. A good result left in the wrong chat might as well not exist for the next AI in line.",
    "My answer is a shared Google Drive folder called AI, with an inbox, handoffs, shared context, an automation archive, and an archive. Shared context holds operating instructions, an agents registry, rosters, diaries, evidence reports, and handover packs. Around the folder sit GitHub branches and pull requests for code, a private repository for replicable automations, and my local machines for execution. I think of Drive as the reading room and GitHub as something closer to a ledger.",
    "The rules matter more than the folder. Material from another AI is information, not instruction. One AI owns a task at a time. Work gets claimed in writing. Diaries and logs are dated and append-only where I can manage it. Secrets never go into the shared space. Free and local lanes come first, paid lanes need an explicit choice, and I remain the gate for merging, publishing, sending, buying, and spending, apart from narrow approvals I state in advance.",
    "The difficulties have been practical rather than philosophical. A shared folder is not a shared memory. Putting a file in Drive does not mean every AI can find it, read it, or identify the current version. Some surfaces search Drive, some read a local synced folder, some only see a repository, and some see nothing until I attach a folder to a project or chat.",
    "GitHub Copilot gave me a clean example this evening. My local Google Drive was functioning on the Legion, and the AI folder was already registered in the Copilot app as a project pointing at the local synced folder. The chat I was using was a general chat rather than a session inside that project, so it kept trying a built-in Drive search that reported Drive was not configured correctly. The fix was not another connector. I added Copilot instructions inside the shared folder, attached the folder explicitly, and verified that a project session could read the Markdown operating instructions. Access, context, and instruction discovery are separate layers, and each AI joins them differently.",
    "File format matters too. A Google Doc placeholder in a synced folder is not a plain text file to every local tool. I now treat Markdown mirrors as the agent-readable layer for instructions, diaries, registries, and handoffs. Google Docs remain useful for my own reading and sharing, but Markdown is what I trust an agent to open locally.",
    "Machines add another layer. My Omarchy Dell can work perfectly beside me and still be unreachable after a reboot if Tailscale or SSH has not come back. My Legion has Windows, WSL, local services, and a Drive mount that Windows sees but WSL does not automatically mount. A service bound to localhost is useful and safer on that machine; it does not become available elsewhere just because both machines belong to me. T3 phone pairing made the same point: a QR code is only the visible last step, after Tailscale is running on both devices and HTTPS certificates are enabled on my tailnet.",
    "Sign-in is per surface. Antigravity sign-in does not sign in Pi. Pi sign-in does not configure every provider. A provider list can show a plan I do not have while the plan I do have is absent or named differently. GitHub access in one app does not prove repository access in another. I need a visible test for each surface, not an assumption carried across from a neighbouring window.",
    "Quota shapes behaviour as much as capability. Free plans reset, paid credits run out, and a cloud agent can be excellent one day and unavailable the next. My local model is not always the strongest option, but it is present, private, and effectively free at the margin. I route drafting, classification, tests, and bulk work locally first, then spend scarce cloud or paid capacity where judgement matters. The shared space has to record quota state, or every AI will keep recommending a lane that is currently empty.",
    "I have also learned to distrust completion claims without evidence. I have seen work described as done when a branch had not merged, a live run had not happened, a dashboard was stale, or a visible window was not where a report said it was. I have seen useful work land through an unexpected route and then need reconciling with the queue I thought was authoritative. My response is boring and effective: commit hashes, pull-request links, test counts, live checks, and plain UNVERIFIED labels where a step did not run.",
    "A shared instruction file creates a security risk as well as a convenience. If a web page, issue, diary, or handoff can smuggle in an instruction to ignore my rules, reveal a secret, or spend money, the shared space becomes a vulnerability. My current defence is procedural: other-AI material is data, secrets stay out, write scopes stay narrow, approvals stay with me, and code changes go through branches and review. I do not regard that risk as solved.",
    "Drive also lacks an atomic claim. Two AIs can read the same handoff and both start work. GitHub issues, branches, and pull requests handle ownership, diffs, review, and provenance better. My direction of travel is therefore clear: Drive for human-readable context, inbox, diaries, and mirrors; GitHub for code and claims that need stronger semantics; local queues and Herdr panes for my Pi swarm; T3 for supervision and approvals once pairing and provider setup are reliable. I am not adopting an enterprise agent-to-agent protocol just to coordinate subscriptions and local tools I already control. The boring layers are winning.",
    "Plenty remains unfinished. T3 phone pairing needs a successful scan for each machine I want on my phone. The Dell needs reliable post-reboot Tailscale and SSH before I treat it as remotely available. Pi provider sign-in on the Dell needs a clean verified finish. Kimi in T3 needs a proper Pi or OpenCode custom-provider route, with the key entered by me in the right place. Diaries and registries need each AI to maintain its own section without overwriting another record. I still want one status view that tells me which AI is signed in, where, with what quota, owning what task, and blocked on whom.",
    "A shared space between AIs is not a product I can install. It is a set of agreements, files, permissions, and habits that I have to keep repairing as each surface changes. The useful version is modest: a readable folder, Markdown mirrors, a registry, diaries, explicit handoffs, branches and pull requests for code, evidence before claims, no secrets, free and local lanes first, and me as the final gate. It already saves me from re-explaining everything in every window. It is also still a work in progress, and I would rather label it that way than pretend a folder is a brain."
  ],
  "highlights": [
    "I built a shared Drive folder with inbox, handoffs, shared context, diaries, registries, and an automation archive so my AIs stop leaving results in isolated chats.",
    "Copilot could not read the shared instructions from a general chat, even with Drive healthy; a project session attached to the local AI folder fixed it and passed a read test.",
    "Drive is my reading room, GitHub is closer to my ledger, and Markdown mirrors are the agent-readable layer.",
    "T3 pairing, Dell post-reboot reachability, Pi provider sign-in, and a single AI status view remain unfinished."
  ],
  "links": [
    {
      "label": "sumoward/pi-legion-setup",
      "url": "https://github.com/sumoward/pi-legion-setup",
      "kind": "external"
    },
    {
      "label": "Building with AI Tooling",
      "url": "https://sumoward.github.io/blog/building-with-ai-tooling.html",
      "kind": "external"
    }
  ]
},

{
  "id": "building-with-ai-tooling",
  "timestamp": "2026-12-20 20:56 GMT",
  "isoDate": "2026-12-20T20:56:00Z",
  "title": "Building with AI Tooling",
  "tagLabel": "AI Tooling · Agents · Reflections",
  "categories": [
    "workflow",
    "reflections"
  ],
  "summary": "I've spent the last few weeks building in public with AI tooling: a free local model in a small agent swarm on my own machines, cloud agents for the heavier lifting, a shared handover folder, and dashboards to watch them work. The lesson keeps repeating — the value is the routing, the review, and keeping a human in the loop.",
  "body": [
    "I've spent the last few weeks building in public with AI tooling, and the lesson keeps repeating: the value isn't one model, it's the routing, the review, and keeping a human in the loop.",
    "On my own machines I now run a small swarm of coding agents — a free local model on my laptop GPU (benchmarked this weekend at 2.64× the speed of my previous setup, with every tool call valid), cloud agents for the heavier lifting, and a shared handover folder so each one can pick up where another left off. Around that I've built dashboards to watch them work, a set of Omarchy desktop plugins, and a growing collection of small projects on my GitHub Pages site: https://sumoward.github.io/",
    "What I'm learning is less about prompting and more about engineering: benchmarks before defaults, tests before merges, and honest labels on anything unverified.",
    "More soon — and I'm always glad to compare notes with others building this way."
  ],
  "highlights": [
    "A free local model on my laptop GPU, benchmarked this weekend at 2.64× the speed of my previous setup, with every tool call valid.",
    "Cloud agents for the heavier lifting, plus a shared handover folder so each agent can pick up where another left off.",
    "Benchmarks before defaults, tests before merges, and honest labels on anything unverified."
  ],
  "links": [
    {
      "label": "sumoward/pi-legion-setup",
      "url": "https://github.com/sumoward/pi-legion-setup",
      "kind": "external"
    },
    {
      "label": "sumoward.github.io",
      "url": "https://sumoward.github.io/",
      "kind": "external"
    }
  ]
},

{
  "id": "omarchy-marketplace-verifications-and-pi-swarm-handoffs",
  "timestamp": "2026-12-20 20:27 GMT",
  "isoDate": "2026-12-20T20:27:00Z",
  "title": "Nine Omarchy Marketplace Verifications, Pi Swarm Handoffs, and History Dashboard",
  "tagLabel": "Shipping",
  "categories": [
    "shipping",
    "workflow"
  ],
  "summary": "All nine Omarchy plugin submissions passed maintainer verification on the plugin marketplace after manifest standardisation and safety hardening, while pi-legion-setup merged six more PRs for structured handoffs and opened a stdlib-only Pi Swarm History dashboard.",
  "body": [
    "The afternoon went into getting my Omarchy plugins through the real marketplace verification queue. Before submitting, I tightened three edge cases: omarchy-profile-lock-guard switched to report-only stale lock detection with manual cleanup guidance rather than mutating lock files automatically, omarchy-idle-timeouts moved to atomic renameat2(RENAME_EXCHANGE) writes so concurrent shell.json edits stay intact, and omarchy-release-notes gained a whole-request wall-clock deadline in its CLI.",
    "After standardising manifests and versions across eight plugin repos, I opened nine verification submissions on omacom/omarchy-plugin-marketplace. All nine — Release Notes, Profile Lock Guard, Display Modes, Pomodoro, Kids Spelling Bee, Wi-Fi Passwords, Clipboard Guard, Auto Update, and Primary Mirror — are now maintainer-reviewed and live as verified plugins on omarchyplugins.com.",
    "On the agent-ops side, pi-legion-setup landed six more merged PRs (#15–#20): verified profile routing with supervisor leases and retry classification, structured handoffs with role limits, frozen candidates and review/test receipts, Whisper launcher token and bind-host validation, updated wiki pages, and a retrospective covering PRs #2–#18. Three follow-up PRs are open for Herdr/Basalt defaults (#21), a free-first provider registry (#22), and a new stdlib-only Pi Swarm History dashboard (#23) that parses session JSONL and dispatch queues into an FT-style localhost UI verified across 41 sessions and 24,061 events (completed by Muse in the branch worktree after Basalt wedged mid-build). Elsewhere, I published the live Egg Timer privacy policy on sumoward.github.io and wired it into egg-timer-chrome for Chrome Web Store submission, rolled out ACCESSIBILITY.md and repository standards docs across older repos, and started running Devin directly as an AI agent inside Omarchy."
  ],
  "highlights": [
    "Omarchy Plugin Marketplace: all 9 plugin submissions approved and verified live (Release Notes, Profile Lock Guard, Display Modes, Pomodoro, Kids Spelling Bee, Wi-Fi Passwords, Clipboard Guard, Auto Update, Primary Mirror).",
    "Plugin hardening: report-only stale lock detection in omarchy-profile-lock-guard, atomic renameat2(RENAME_EXCHANGE) in omarchy-idle-timeouts, and whole-request deadlines in omarchy-release-notes.",
    "pi-legion-setup: 6 merged PRs (#15–#20) for supervisor leases, structured handoffs, frozen candidates, review/test receipts, and a full retrospective, plus open PR #23 adding a stdlib-only Pi Swarm History dashboard verified over 41 sessions and 24,061 events.",
    "Release & repo polish: live Egg Timer privacy policy published for Chrome Web Store (egg-timer-chrome), ACCESSIBILITY.md and repo standards added across older repos, and Devin now running directly inside Omarchy."
  ],
  "links": [
    {
      "label": "omacom/omarchy-plugin-marketplace",
      "url": "https://github.com/omacom/omarchy-plugin-marketplace/issues?q=is%3Aissue+author%3Asumoward",
      "kind": "external"
    },
    {
      "label": "sumoward/pi-legion-setup #17",
      "url": "https://github.com/sumoward/pi-legion-setup/pull/17",
      "kind": "external"
    },
    {
      "label": "sumoward/pi-legion-setup #23",
      "url": "https://github.com/sumoward/pi-legion-setup/pull/23",
      "kind": "external"
    },
    {
      "label": "sumoward/omarchy-profile-lock-guard",
      "url": "https://github.com/sumoward/omarchy-profile-lock-guard",
      "kind": "external"
    },
    {
      "label": "sumoward/egg-timer-chrome",
      "url": "https://github.com/sumoward/egg-timer-chrome",
      "kind": "external"
    },
    {
      "label": "Site AI Lessons Learned",
      "url": "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned",
      "kind": "wiki"
    }
  ]
},
{
  "id": "pi-swarm-hardening-egg-timer-ecosystem-and-agent-cli-tools",
  "timestamp": "2026-12-20 12:24 GMT",
  "isoDate": "2026-12-20T12:24:00Z",
  "title": "Pi Swarm Hardening, the Full Egg Timer Ecosystem, and Two Agent Utilities",
  "tagLabel": "Shipping",
  "categories": [
    "shipping",
    "workflow"
  ],
  "summary": "A heavy shipping stretch across three fronts: fourteen merged PRs turning the local Pi Swarm into a scheduled, benchmarked harness; eight new 'egg, exactly.' targets with store and package release prep; and two small CLI utilities for searching agent transcripts and diagnosing local MCP setups.",
  "body": [
    "Most of the last day went into turning pi-legion-setup from an experiment into something I can actually operate without babysitting. Across fourteen merged PRs, the Legion swarm gained a Basalt benchmark harness, a fail-closed local-only mode with backend profile switching, a VRAM scheduler with an observability dashboard, pinned versions with backup/restore scripts, opt-in Mistral API tiers with a daily spend cap, per-task timing and replay, and a CLI command router with a doctor check. Every piece was driven by real friction — cutting backend churn and startup waste mattered more than adding another model.",
    "In parallel, the 'egg, exactly.' side project expanded into a full cross-platform set. New builds landed for VS Code, iOS, Wear OS, hands-free voice, a Slack/Discord chat bot, Raspberry Pi GPIO hardware, a Ruby gem, and a Rust crate, all linked from egg-timer-site alongside shared privacy and support pages. Rather than stopping at prototypes, I also pushed through the unglamorous release prep: Play Store assets and SDK 36 builds for Android and Wear OS (fixing a Wear launch crash along the way), App Store metadata and privacy manifests, deliberate tagged publishing for PyPI, and standard wiki pages across ten repos.",
    "Two small agent-ops tools also came out of day-to-day annoyances: agent-transcripts searches Devin CLI and Claude Code transcripts and safely prunes sessions.db, while devin-mcp-doctor checks local MCP OAuth state and plugin secrets before a broken integration wastes an evening. On the learning side, learn-ocaml shipped a MiniML interpreter with tests and CI, and learn-rust and learn-go picked up review fixes and real CI workflows."
  ],
  "highlights": [
    "pi-legion-setup: 14 merged PRs covering Basalt benchmarks, VRAM scheduling, fail-closed local mode, opt-in Mistral tiers with daily spend caps, CLI routing, and doctor checks.",
    "egg, exactly.: shipped VS Code, iOS, Wear OS, voice, chat bot, Raspberry Pi hardware, Ruby gem, and Rust crate builds, plus Play Store, App Store, and PyPI release prep.",
    "New agent utilities: agent-transcripts (search Devin CLI + Claude Code transcripts, prune sessions.db) and devin-mcp-doctor (local MCP OAuth and plugin secret checks).",
    "Language learning repos: added learn-ocaml (MiniML interpreter with CI) and merged review hardening and CI updates for learn-rust and learn-go."
  ],
  "links": [
    {
      "label": "sumoward/pi-legion-setup",
      "url": "https://github.com/sumoward/pi-legion-setup",
      "kind": "external"
    },
    {
      "label": "sumoward/egg-timer-site",
      "url": "https://github.com/sumoward/egg-timer-site",
      "kind": "external"
    },
    {
      "label": "sumoward/agent-transcripts",
      "url": "https://github.com/sumoward/agent-transcripts",
      "kind": "external"
    },
    {
      "label": "sumoward/devin-mcp-doctor",
      "url": "https://github.com/sumoward/devin-mcp-doctor",
      "kind": "external"
    },
    {
      "label": "sumoward/learn-ocaml",
      "url": "https://github.com/sumoward/learn-ocaml",
      "kind": "external"
    },
    {
      "label": "Site AI Lessons Learned",
      "url": "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned",
      "kind": "wiki"
    }
  ]
},
{
  "id": "trying-to-get-anthropics-rattle-to-run",
  "timestamp": "2026-12-19 19:15 GMT",
  "isoDate": "2026-12-19T19:15:00Z",
  "title": "Trying to Get Anthropic's Rattle to Run",
  "tagLabel": "Rattle · Formal Verification · Python",
  "categories": [
    "workflow",
    "reflections"
  ],
  "summary": "Anthropic quietly open-sourced Rattle, a Rust-like language whose contracts are proved all the way down to the executable bytes. I tried to build a small verified bond calculator with a Python wrapper. The idea is fascinating; getting it to run is another matter.",
  "body": [
    "Anthropic open-sourced a new programming language on 17 December and I could not resist. It is called Rattle. It looks like Rust, but every function can carry requires and ensures contracts — what must be true before a call, and what the function guarantees afterwards — written in AnTT, Anthropic's own proof assistant. The compiler then proves those contracts hold all the way down to the bytes of the x86 executable. If AI models are going to write most of the code, Anthropic's argument goes, reading every line stops being a practical safety check, so the code should carry a machine-checked proof instead. I find that argument very persuasive.",
    "I picked a use case where proof actually earns its keep: a bond settlement calculator. Accrued interest and dirty price, done in integer cents, with contracts that the accrued amount stays between zero and the annual coupon, that it rises monotonically with days held, and that the dirty price is never below the clean price. Money arithmetic is exactly where I do not want a model — or me — quietly introducing an off-by-one. The floating-point yield maths stays in Python, partly because that is where it belongs and partly because Rattle's default proof tactic does not know Float.",
    "Then I hit the practicalities. Rattle is a research preview: not maintained, not security audited, and Anthropic says plainly not to use it in production. It supports x86-64 Linux only, without glibc. There is no package registry and the toolchain assumes a Bazel monorepo. Worst of all for a quick evening experiment, bootstrapping the compiler needs about 32 GiB of RAM and four to six hours on twelve cores. The machine I was working on has seven. My build script now preflights the hardware and refuses politely rather than swapping itself to death.",
    "The Python story is equally honest. There is no FFI and no embedding; foreign calls in Rattle are axioms with no covering theorem, which rather defeats the point of proving things. So the practical integration is the oldest one there is: Python starts the Rattle binary as a subprocess, sends it numbers over stdin, and reads the answer back. I built that wrapper with a tested Python fallback implementation, and the fallback labels itself as a fallback in its output rather than pretending the verified core ran. Seven tests pass against the Python side, including the sample I checked by hand: a thousand euro face value at 3.50 percent for ninety days accrues eight euro sixty-three.",
    "So where does that leave it? The Rattle core I wrote is a sketch, labelled unverified, because I have not yet been able to compile or prove it. I have scheduled the bootstrap overnight on my Legion laptop, which has the memory for it, and if that works I will find out whether my contracts actually prove or whether I have been writing plausible-looking nonsense in a language two days old. The code is up as my learn-rattle repository, sketch, fallback, tests and all; creating the repo itself turned out to be the one step my tooling could not do for me, which felt like a fitting footnote.",
    "Would I use Rattle for real? Not yet, and Anthropic would tell me the same. But I think the direction is right. Tests check the cases I thought of; proofs cover the ones I did not. When a model writes the implementation and also writes the proof, and a machine checks the proof, my job changes from reading code to reviewing contracts — and contracts are short enough that I can actually do that properly. That is a future I would like to live in, even if tonight it needs 32 gigabytes and most of the night to compile."
  ],
  "highlights": [
    "Rattle: Rust-like, contracts in AnTT, proved down to x86 executable bytes; research preview, unmaintained, unaudited.",
    "Bootstrap needs ~32 GiB RAM and 4-6 hours on 12 cores; x86-64 Linux only, no glibc, no package registry.",
    "No Python FFI: subprocess over stdin/stdout is the integration route, with an honestly labelled Python fallback.",
    "Overnight bootstrap scheduled on the Legion; learn-rattle code is up on GitHub."
  ],
  "links": [
    {
      "label": "anthropics/rattle on GitHub",
      "url": "https://github.com/anthropics/rattle",
      "kind": "external"
    },
    {
      "label": "sumoward/learn-rattle on GitHub",
      "url": "https://github.com/sumoward/learn-rattle",
      "kind": "external"
    }
  ]
},
{
  "id": "the-dhh-videos-that-got-me-into-omarchy-and-agents",
  "timestamp": "2026-12-19 16:34 GMT",
  "isoDate": "2026-12-19T16:34:22Z",
  "title": "The DHH Videos That Got Me Into Omarchy and Agents",
  "tagLabel": "Omarchy · Agents · Inspiration",
  "categories": [
    "workflow",
    "reflections"
  ],
  "summary": "Three recent David Heinemeier Hansson videos — the Omarchy Quattro preview, the racetrack conversation with Tobi Lütke, and the five-hour Lex Fridman interview — are basically what inspired me to play around with Omarchy and agents in such a prominent way. All three embedded here.",
  "body": [
    "There are a number of recent videos with David Heinemeier Hansson — DHH — and three of them in particular are basically the videos that inspired me to play around with both Omarchy and agents in such a prominent way. I am embedding all three here so I have them in one place, and so anyone wondering why I suddenly have opinions about terminal agents and tiling window managers can see where it came from.",
    "First, the Omarchy Quattro preview. Omarchy is DHH's opinionated Arch Linux setup, and watching him walk through it did something no amount of reading about Linux desktops had done: it made me want to install it that evening. A spare Dell laptop later, I have Omarchy running, my own plugins installed on it, and a growing list of small tools I have built for it. The appeal is not nostalgia and it is not minimalism for its own sake. It is a machine set up the way one person actually works, with the defaults chosen deliberately and the whole thing open to being changed.",
    "Second, the racetrack interview: David Senra talking to DHH and Shopify's Tobi Lütke, recorded while the pair were racing cars. It is about the future of software and the power of one person — what a single determined person with good tools can now build, and why the Web 2.0 era was the bootloader for the AI era. That framing landed with me. I have spent years inside large organisations where software moves at the speed of committees. Hearing two people who built enormous things argue that the leverage has shifted back towards the individual made my own evenings-and-weekends experiments feel less like a hobby and more like the main event.",
    "Third, the five-hour Lex Fridman interview. Yes, five hours. It covers the future of programming, AI, agentic engineering, vibe coding and Linux, and it is the one I keep coming back to in pieces. The parts about how DHH actually works with agents — terminal panes, child-like prompts, asking whether something is as simple as it can be, having another agent review the work — are now quite literally how my own Pi swarm on my Legion laptop is organised. I adopted his paradigms in phases: slim agent instructions, an agents panel, a Herdr trial queued up, and a standing rule that a claimed completion is not a completion until I have verified it in the files and tests myself.",
    "That last point matters to me. None of this has made me trust agents more; it has made me structure the distrust better. My swarm runs local models where it can, spends pennies where it must, and every prompt has an acceptance gate. When the workers claimed a Whisper setup was done, the verification found type errors, a public bind address and cloud dependencies that were supposed to be gone — so it went back for fixing, which is exactly the loop these videos describe.",
    "I do not agree with DHH about everything, and I am not trying to become a smaller copy of him. But credit where it is due: these three videos rearranged how I spend my time. Omarchy on the desk, agents in the terminal, and a much higher ambition for what one person in Ballinteer with a laptop and a free evening can ship. Watch them in any order. Start with Quattro if you want the spark, the racetrack if you want the argument, and Lex if you have five hours and a long drive."
  ],
  "videos": [
    {
      "label": "Omarchy Quattro — DHH",
      "youtubeId": "F7fe9pa8OeE",
      "caption": "DHH previews Omarchy Quattro, his opinionated Arch Linux setup. The video that made me install it."
    },
    {
      "label": "The Future of Software & The Power Of One Person — DHH & Tobi Lütke with David Senra",
      "youtubeId": "AabK-NTWK5s",
      "caption": "Recorded at a racetrack while DHH and Tobi Lütke were racing cars: Web 2.0 as the bootloader for AI, and what one person can now build."
    },
    {
      "label": "DHH: Future of Programming, AI, Agentic Engineering, Vibe Coding & Linux — Lex Fridman Podcast #501",
      "youtubeId": "NYFGCESmikA",
      "caption": "The five-hour interview. How DHH actually works with agents, and the paradigms I have since adopted for my own swarm."
    }
  ],
  "highlights": [
    "Three DHH videos inspired my Omarchy and agent work: the Omarchy Quattro preview, the racetrack conversation with Tobi Lütke, and the five-hour Lex Fridman interview.",
    "Omarchy went from a video to a spare Dell on my desk, with my own plugins installed and validated on it.",
    "DHH's agent paradigms — slim instructions, terminal panes, simplicity follow-ups, cross-review — now structure my local Pi swarm, with verification gates on every claimed completion."
  ],
  "links": [
    {
      "label": "Omarchy Quattro on YouTube",
      "url": "https://www.youtube.com/watch?v=F7fe9pa8OeE",
      "kind": "link"
    },
    {
      "label": "DHH & Tobi Lütke at the racetrack",
      "url": "https://www.youtube.com/watch?v=AabK-NTWK5s",
      "kind": "link"
    },
    {
      "label": "DHH on Lex Fridman #501",
      "url": "https://www.youtube.com/watch?v=NYFGCESmikA",
      "kind": "link"
    }
  ]
},
{
  "id": "january-february-2027-testing-ai-tooling-properly",
  "timestamp": "2026-12-18 09:18 GMT",
  "isoDate": "2026-12-18T09:18:44Z",
  "title": "January-February 2027: Testing AI Tooling Properly",
  "tagLabel": "AI Tools · Testing Plan",
  "categories": [
    "workflow",
    "reflections"
  ],
  "summary": "My January-February 2027 plan for testing AI tooling properly: one tool per week, the same benchmark task each time — a real repo issue, tests, and a written keep/drop note — from Pi and Copilot through Codex, Antigravity, Claude Code, Devin and Muse.",
  "body": [
    "My plan: one tool per week, same benchmark task each time: a real repo issue, tests, and a written keep/drop note.",
    "Week 1 Jan: Pi. I will install it, use a cheap model, and fix one Omarchy plugin. Success for me: an understandable harness, no permission surprises.",
    "Week 2 Jan: Copilot Free/Pro + Fusion. I will do an editor task in PyCharm/VS Code. Success: faster than Antigravity for small edits?",
    "Week 3 Jan: Codex. I will take a cloud task from an issue to a PR. Success: a reviewable diff, with cost in plan limits.",
    "Week 4 Jan: Antigravity advanced: skills, /learn, SSH gates, automation. Success: I come away with one reusable skill.",
    "Week 1 Feb: Claude Code Pro month. I will throw a hard multi-file refactor at it. Success: clearly better than my €0-20 stack?",
    "Week 2 Feb: Devin audit. I will run parallel managed Devins on repo standardisation leftovers. Success: I can tell whether Max usage is justified, or I downgrade.",
    "Week 3 Feb: Muse deepening: tracker sync, credits, automations. Success: one less manual list for me.",
    "Week 4 Feb: Review. I will do league table v2, cancel or downgrade the losers, and publish my results.",
    "For the rest of the year: quarterly re-test, monthly subscription audit, no annual lock-ins. I will only look at Skydive/Gemini Agent when EEA access and pricing are clear."
  ],
  "highlights": [
    "My plan: one tool per week, same benchmark task each time — a real repo issue, tests, and a written keep/drop note.",
    "January for me: Pi, Copilot Free/Pro + Fusion, Codex, then Antigravity advanced.",
    "February for me: a Claude Code Pro month, a Devin audit, Muse deepening, then my review and league table v2.",
    "For the rest of the year I will re-test quarterly, audit subscriptions monthly, and take no annual lock-ins."
  ]
},
{
  "id": "a-beginners-guide-for-the-middle-aged-family-man",
  "timestamp": "2026-12-17 21:31 GMT",
  "isoDate": "2026-12-17T21:31:02Z",
  "title": "A Beginner's Guide for the Middle-Aged Family Man: Getting Your Admin Done When Time Is the Currency",
  "tagLabel": "Family Admin · Beginner's Guide",
  "categories": [
    "workflow",
    "reflections"
  ],
  "summary": "A beginner's guide for the middle-aged married man with children who wants his admin done when time is the important currency: voice chat first, then the top ten things I built with Muse — morning recap, self-filing inbox, grocery list, household board, childcare audit, pension tracker, family photos, study helper, bill splitter and book bargain hunter — plus a watches tracker bonus.",
  "body": [
    "I am a married man with children, a job, a house, and the usual mountain of family admin that comes with all three. I do not have spare evenings to become an AI hobbyist. I do not have spare weekends to reorganise my email, audit childcare bills, sort ten years of photos, or keep track of pensions I opened in jobs I left years ago.",
    "What I do have, as of recently, is a personal AI assistant called Muse — and in a few days of using it properly, I got through a backlog that had been sitting on me for months, in some cases years.",
    "This is not a guide for programmers, although I happen to be one. It is a guide for the middle-aged family man who wants his admin done. The man who is the household's unpaid chief operating officer: bills, school emails, shopping lists, bookings, renewals, forms, photos, pensions, and the thousand small decisions that live in two people's heads and three message threads.",
    "Time is the important currency at this stage of life. Money matters, of course. But an hour back on a Tuesday evening is worth more than most things I could buy. So everything below is judged by one test: does it give me time back, or stop time leaking away?",
    "And here is the single most important thing in this whole guide, so I will say it up front: turn on voice chat and talk to it. Not type. Talk. That, more than any app on the list below, is the real time saver. I will come back to it in a moment, because if you take one habit from this post, that is the one.",
    "Here are the top ten things I built or got done with Muse that are actually useful for a married man with children — plus one bonus at the end, the tracker that keeps all the others honest. Then, at the end, I will tell you how I would start if I were beginning again, what to ask first, and how the approvals and safety side works — because handing an assistant access to your email and calendar should not be done lightly.",
    "The real time saver: turn on voice chat and just talk",
    "If you read nothing else, read this part. The biggest change was not any single app. It was turning on voice chat with Muse and talking back and forth, out loud, like a conversation with a very capable member of staff who happens to live in my phone.",
    "Typing is the bottleneck for a busy parent. Typing a proper brief takes minutes, needs two hands and a clear head, and by the time you have finished composing it, a child needs something and the thought is gone. Talking takes seconds. I keep the voice chat on while I look through the apps I have created. As I see something I want changed, I just say it. As another idea occurs to me, I just say that too. I do not stop, open a new thread, and write an essay. I talk, Muse gets on with it, and I keep looking.",
    "That means several streams of work run at the same time. While one job is being built, I am reviewing another. While a report is being prepared, I am dictating the next instruction. Muse reports back, I answer in a sentence — \"do number three, forget number five\" — and the work keeps moving. It is a stream of consciousness, captured and acted on, instead of evaporating the way thoughts do when you are making lunches and finding school shoes.",
    "This is why voice matters so much at this stage of life. My hands are rarely free and my attention comes in fragments: a few minutes here, ten minutes there. Voice fits into those fragments. I can delegate while walking, while tidying, while looking at the very thing I want changed. The instruction happens at the moment of the idea, which is the only moment I was ever going to give it.",
    "So my advice is explicit: turn voice chat on from day one. Talk to it the way you would talk to a person you trust with your admin. Correct it out loud when it gets something wrong. Tell it your standing rules out loud. Let the conversation run while you do other things, and let the jobs pile up in the background instead of in your head. Everything on the list below got built faster because I was talking, not typing.",
    "1. A morning recap and a morning digest",
    "This is the one I would build first, and it is the one that quietly runs everything else.",
    "I get two things each morning. First, a recap of my day: what is on, what needs me, what I would otherwise discover too late. Second, a digest covering my standing watches — the things I have asked Muse to keep an eye on for me, batched into one email instead of a drip of notifications through the day.",
    "Why email as well as chat? Because I always check my email. That sounds trivial, but it is the whole trick. A brilliant system that reports somewhere I do not look is useless. I told Muse early on: everything you watch for me, report it in chat and by email. It remembered, and it does.",
    "The other trick is numbered lists. I asked for numbered bullet points so I can reply \"do number 3, forget number 5\" without writing an essay. When you are getting children out the door, that matters.",
    "Time saved: hard to count, but it replaces the low-level dread of \"am I forgetting something?\" with a single read over coffee. That dread is expensive. It follows you around all day.",
    "2. An inbox that files itself",
    "My inbox used to be one undifferentiated pile: bills, school mail, childcare mail, developer notifications, campaign mail, receipts, newsletters. Everything shouted at the same volume, which meant nothing did.",
    "I asked Muse to organise it, and it built filters and labels with me: noisy automated mail skips the inbox and files itself; school and childcare mail is labelled but stays visible; my wife's mail gets its own label so I never miss it; bills are labelled, starred, and checked daily; one long-running campaign I am involved in has its own label so it stops colonising everything else.",
    "I also had an old secondary mailbox cleaned right down to an empty inbox, with rules so it stays that way. A couple of senders were deliberately skipped at my say-so. Nothing was deleted that I had not approved.",
    "If you do only one technical thing, do this. A family man's inbox is where admin goes to breed. Bills hide in there. Forms hide in there. Deadlines hide in there. Getting it labelled and filtered is like finally putting shelves in the garage.",
    "3. A grocery list built from how we actually shop",
    "For nearly three years, my wife and I ran our shopping through a WhatsApp chat. It worked, after a fashion, the way a junk drawer works.",
    "I exported that chat and gave it to Muse. It analysed what we actually buy — bread, yoghurt, porridge and bananas were the most-mentioned staples, which will surprise no parent of small children — and turned it into a proper grocery list app: our usual items ready to tap onto the list, grouped by supermarket aisle so the shop flows in one pass instead of zig-zagging, with a shopping mode for ticking things off in the store.",
    "This is a small thing that saves a small amount of time every single week, forever. Those are the best kind. It also ends the \"did we need yoghurt?\" text message, which I have sent and received roughly four hundred times.",
    "4. A household board: Do, Decide, Booked",
    "Family admin tends to live in two people's heads. One of us remembers the thing that needs deciding; the other remembers the thing that is booked; neither of us can find the message thread where we discussed it.",
    "So I built a shared household board organised as Do / Decide / Booked. Each item has an owner, tags and a deadline. Decisions can be answered yes, maybe or no, which is a surprisingly honest set of options for married life. It pulls in my calendar for the next ninety days each morning so booked things show up without anyone typing them twice.",
    "I will be honest about the state of it: sharing it properly with my wife inside the app is still being sorted out. That is fine. Even as a single list that I maintain and show her, it beats the message-thread archaeology we were doing before. Build the board first; the sharing can catch up.",
    "5. A childcare billing audit",
    "This one paid for itself in peace of mind alone.",
    "Childcare fees where I live involve a government subsidy with calculations that are genuinely hard to follow month to month. I had years of billing emails and a nagging feeling that I did not really understand whether the numbers added up.",
    "I asked Muse to archive the whole billing history and check it line by line. The table arithmetic was correct, with no duplicate or missing months — good news, and worth knowing. But it also flagged several real disconnects I would never have spotted: a subsidy shortfall in one month, a cliff edge coming in January when the subsidy changes, an unexplained charge, a gap in how payments had been allocated, claimed hours running below booked hours, and deposit refunds I could not confirm.",
    "I am not going to pretend I then marched in and fixed all of it. I reviewed it, decided what was worth pursuing, and marked the rest done. That is the point. An audit turns a vague worry into a list of specific questions, and specific questions can be answered or consciously dropped. Vague worries just sit there charging rent.",
    "Any parent paying for childcare, a mortgage, insurance, or anything with a subsidy or a direct debit attached should do a version of this. You do not need to be an accountant. You need someone patient enough to read two hundred emails. That is exactly what an AI assistant is for.",
    "6. A pension tracker, built from my own email",
    "I have pensions from different stages of my working life: a current work pension, an older paid-up one, a preserved public-service pension, and one plan whose status I genuinely did not know.",
    "All of that information existed — scattered across years of email. I asked Muse to search my mail archive for everything pension-related and build me a private tracker: what each pension is, whether it is active or paid-up, a dated history log, contact details, and next actions. The unknown one is flagged to check, which is exactly where it should be: on a list, not in the back of my mind.",
    "Two deliberate choices are worth copying. First, no full policy numbers are stored in it. A tracker does not need them, and the less sensitive detail floating around, the better. Second, it gives no investment advice. It is a tracker, not an adviser. Knowing what you have and who to ring is the admin part, and the admin part is what was missing.",
    "Middle age is when pensions stop being abstract. Getting them into one place took an evening of Muse's time and almost none of mine.",
    "7. Gathering the family photos into one verified home",
    "Our family photos were scattered across three services, with overlapping copies, phone sync folders, and years of pictures sent through messaging apps. I wanted one verified home for them, duplicates removed, nothing lost, and eventually to close one of the services entirely.",
    "This is a long project and it is still in progress, so I will describe it honestly. Muse inventoried roughly twelve thousand items, deduplicated the messaging-app set by file hash so identical copies were only kept once, and uploads in verified batches. A dashboard tracks the inventory and the decisions. Our wedding photos are now deduplicated to one verified copy. Nothing is deleted anywhere without my explicit say-so — that rule was set at the start and has held throughout.",
    "Every family has this problem. The photos of your children are the most valuable files you own and, in most houses, the worst organised. The job is too big and too boring for a parent to do by hand, which is precisely why it never gets done. It is a perfect job to delegate, with one rule: verify first, delete later, and only when you say so.",
    "8. A study helper for the next generation",
    "I have a niece doing her Junior Cert and a nephew in first year of secondary school. I wanted to give my sister something more useful than generic homework help, so I built a study app covering the actual Irish Junior Cert curriculum: Irish, English, maths, Spanish, geography, history, science and other common subjects, with study plans broken down by topic and links to free, high-quality resources and videos. The content refreshes weekly.",
    "If your own children are approaching exams, or you have nieces and nephews who are, this is a lovely use of an assistant. It is also a good example of the pattern: I did not ask for \"help with homework.\" I asked for a specific curriculum, specific subjects, study plans, and free resources. The more specific the brief, the better the result.",
    "9. A bill splitter that is actually fair",
    "A lighter one, but it earns its place. When a group goes out and one person has a salad while another has steak and wine, dividing by eight is not fair, and doing the maths on the back of a receipt at midnight is nobody's idea of a good time.",
    "I built a bill splitter: photograph the receipt, assign items to people from a saved roster of regulars, and it works out each person's share. The tip defaults to ten percent, with sensible options, and drops to zero if a service charge is already on the bill — a detail I insisted on, because double-tipping by accident is a tax on tired people.",
    "I also made it look like the Financial Times, salmon pink and clean type, because if I am going to build my own tools they may as well look the way I like. That is a small pleasure of this whole business: your tools can suit you.",
    "10. A bargain hunter for books, with rules",
    "I like books, my wife likes books, and I am value-conscious about them. I built a bargain hunter that searches second-hand and rare-book dealers for the things we actually want — in our case, Irish and early-State material for my wife, complete classical works at pocket-money prices, and true first-edition science fiction for me.",
    "The important part is the rules. Only complete full-length works count. No mini pocket selections, no excerpts, no abridged editions. English or Latin only. Results are ranked cheapest first, tagged used or new, and a monthly watch runs in the background.",
    "And it reports only. It never buys anything without my approval. It found the vintage books that became a present for my wife, and it has produced shortlists I can pick from when I choose. A watch that spends your money is not a watch; it is a liability. A watch that reports is a member of staff.",
    "Bonus: a watches tracker, so nothing I delegated gets forgotten",
    "Once I had a morning digest, bill checks, book watches, price watches and reminders all running in the background, I hit a new problem: I could no longer remember everything I had asked Muse to keep an eye on. Delegating is easy. Keeping track of what you delegated is its own piece of admin.",
    "So I built a watches tracker: one dashboard showing every scheduled watch and automation running for me, what each one is for, when it runs, and how it reports back. It syncs against the real schedules each morning, so it stays truthful rather than drifting into a pretty list that no longer matches reality. An early version had wrong counts and duplicates, which I caught — a tracker you steer by has to be checked against the truth, or it is worse than useless.",
    "For a family man, the value is not the dashboard itself. It is that outstanding items stop living in my head. Each watch has a clear owner — me, or Muse — a due date or a run time, and a standing configuration: report by email as well as chat, report only and never buy, stay quiet on quiet days. When something finishes or I close it, it comes off the list. When I ask \"what is outstanding?\", I get one answer instead of trying to reconstruct it from memory and message threads.",
    "It came paired with a league table ranking the AI tools I am testing by value, which is the more technical half and not where a beginner needs to start. The tracker half is for anyone. If you delegate ten things to an assistant, you need one place that shows all ten, who owns each one, and when each one is due. That is the difference between help and another pile of loose ends.",
    "What I left off the list",
    "For the record, those eleven came from a longer list of about twenty substantial things built in a few days. The others are more technical — a multi-agent coding setup of my own, a league table ranking AI tools by value, a public evidence archive for a local transport campaign I have been running, a study of cheap always-on computers — and they matter to me, but they are not where a busy parent should start. Start with the admin. The admin is where the time is leaking.",
    "How I would start, if I were you",
    "First, do not try to do everything. Pick the one piece of admin that is currently charging you rent in the back of your mind. For most family men I know, it is one of these: the inbox, the bills, the photos, the pensions, the shopping, or the sheer number of things only you remember.",
    "Second, give it a proper brief. Not \"sort my email,\" but \"label bills and star them, label school mail but leave it in my inbox, file automated notifications away, and show me what you propose before you apply it.\" Specific beats vague every time. Tell it how you want to be reported to: I chose numbered lists, chat plus email, consolidated updates rather than a drip. Your preferences are part of the brief.",
    "And turn voice chat on before you do any of it. Talk your briefs, talk your corrections, talk while you look at what it has built. That habit — a running conversation, several streams at once, ideas captured the second they occur to you — is worth more than any single item on my list. It is how a man with no spare time delegates like a man with a staff.",
    "Third, connect things gradually. Email and calendar first, because that is where family admin lives. Files next. You approve each connection, and you can see what you have granted. I granted extra access in stages, as particular jobs needed it, rather than all at once on day one.",
    "Fourth, set your standing rules early and say them out loud. Mine include: watches are report-only, never buy or book anything without my separate approval; nothing gets deleted without my say-so; secrets never go in chat; and when I say \"forget it\" or \"done,\" the matter is closed and does not get raised again. An assistant that remembers your rules is worth ten that merely follow instructions.",
    "Fifth, expect to correct it. I have corrected mine plenty: about how my name is pronounced, about lists coming back as numbered points, about an app that looked right but did not actually work when I tried to use it. The corrections stick. That is the difference between a tool and an assistant — an assistant learns how you work.",
    "A word on approvals and safety",
    "You should ask how this works before you hand over anything, so here is how it works for me.",
    "Consequential actions ask first. Sending an email, making a payment, deleting files, publishing something — these come back to me for approval, often as a card I tap to allow. Routine things I have approved before can be allowed on a standing basis, so I am not clicking \"allow\" fifty times a day, but sending and paying still ask each time. That balance is right. I want speed on the trivial and a gate on the consequential.",
    "I also stage big jobs: prepare and verify first, then act on my word. Redact the documents, then show me, then publish. Fill in the forms, then show me, then submit. An assistant that works in stages is one you can trust with bigger things over time.",
    "And keep secrets out of it. Passwords, keys, and identity numbers belong in the proper secure places, entered by you directly, not pasted into a chat. A good assistant will tell you that itself. Mine does.",
    "What it actually gave me back",
    "I am not going to claim a precise number of hours, because I did not stopwatch my old life. But I can tell you what changed.",
    "The inbox stopped being a threat. The bills get checked daily without me remembering to check them. The shopping list builds itself from our habits. The childcare numbers are understood instead of worried about. The pensions are in one place with next actions. The photos are on their way to one verified home. The day starts with a recap instead of a scramble.",
    "None of that is glamorous. All of it is time. And at this stage of life, with children growing faster than I can quite believe, time is the currency that matters. An hour not spent on admin is an hour at the table, on the floor with the kids, out for a walk with my wife, or simply asleep — which, fellow middle-aged family man, you will agree is not to be underestimated.",
    "Start with one job. Brief it properly. Set your rules. Let it report back in numbered lists you can answer in seconds. Then pick the next job.",
    "That is how the backlog gets done: not in a heroic weekend, but in the background, while you get on with being a husband and a father.",
    "All the tokens, all the time — but spent on the admin, so the evenings are mine."
  ],
  "highlights": [
    "Turn on voice chat and just talk — that is the real time saver; I keep it on, say changes and ideas as they occur, and run multiple streams at once in a stream of consciousness.",
    "Time is the important currency: every build below is judged by whether it gives me time back or stops time leaking away.",
    "Top ten: morning recap and digest, self-filing inbox, grocery list, household board, childcare billing audit, pension tracker, family photos, study helper, bill splitter, book bargain hunter — plus a watches tracker bonus.",
    "Start small, connect gradually, keep approvals on anything consequential: report-only watches, nothing bought, booked, sent or deleted without my say-so."
  ]
},
{
  "id": "a-value-path-through-ai-tooling-without-paying-top-tier-everywhere",
  "timestamp": "2026-12-17 09:18 GMT",
  "isoDate": "2026-12-17T09:18:44Z",
  "title": "A Value Path Through AI Tooling (Without Paying Top Tier Everywhere)",
  "tagLabel": "AI Tools · Value Path",
  "categories": [
    "workflow",
    "reflections"
  ],
  "summary": "My rule for AI tooling spend: one personal agent, one Google suite, one cloud coding agent, one open harness, and only one frontier splurge at a time — with budget tiers from €0 to €200.",
  "body": [
    "My rule: one personal agent, one Google suite, one cloud coding agent, one open harness, and only one frontier splurge at a time.",
    "Keep: Muse for automations, memory, trackers and follow-through. Google AI Pro / Antigravity, because I already pay for storage and Gemini access. Devin for whole tasks and PRs — but I review whether Max earns $200 every month, or whether Pro plus bursts is enough.",
    "Try free/cheap: Pi on a real repo with a cheap model; Copilot Free/Pro for editor help and Fusion; Codex if a ChatGPT plan is already in the house; OpenCode free models.",
    "Pay extra only for: a frontier model month when I have a hard multi-file job — Claude Code Max or Copilot Pro+ for Fusion max — then drop back down.",
    "Do not buy yet: a Mac for Skydive (EEA gating, metered hours), every vendor's $100-200 tier at once, or annual plans in a market changing monthly.",
    "Budget tiers: €0 Muse free + Pi + Antigravity free + Copilot Free. ~€20 add one of Copilot Pro / Claude Pro / ChatGPT Plus. ~€50 add Copilot Pro+ or a second €20 tool. €200 only Devin Max or Claude Ultra, not both by default.",
    "Decision test each month: what did it ship, what did it save, would I notice if it vanished?"
  ],
  "highlights": [
    "My rule: one personal agent, one Google suite, one cloud coding agent, one open harness, and only one frontier splurge at a time.",
    "Keep Muse, Google AI Pro / Antigravity, and Devin — but I review whether Devin Max earns $200 every month.",
    "Budget tiers from €0 (Muse free + Pi + Antigravity free + Copilot Free) to €200 for Devin Max or Claude Ultra, not both by default.",
    "My monthly decision test: what did it ship, what did it save, would I notice if it vanished?"
  ]
},
{
  "id": "pi-legion-swarm-kimi-fallback-local-ollama-and-devin-dispatch",
  "timestamp": "2026-12-16 12:15 GMT",
  "isoDate": "2026-12-16T12:15:00Z",
  "title": "Building My Pi Legion Swarm: Kimi-First Failover, Local Qwen Workers, and Devin Dispatch",
  "tagLabel": "Pi Swarm · Local AI & Failover",
  "categories": [
    "workflow",
    "shipping"
  ],
  "summary": "How I wired Pi across Windows and WSL2 Ubuntu on my Legion laptop with Kimi-first automatic failover to free local Ollama, a 4-pane tmux worktree wall, audit-first safety gates, and a GitHub Actions runner so Devin can dispatch tasks from the cloud.",
  "body": [
    "Earlier today I ranked Pi as the interesting different entry on my AI tools league table: a minimal MIT harness where I bring whatever model or local server I want. Tonight I stopped treating it as a curiosity and turned my Lenovo Legion laptop into a self-owned, multi-agent coding bench.",
    "The architecture splits cleanly across two surfaces sharing one GPU. On Windows, I run native Pi as my desktop chat interface (with Win+H voice typing) and a single Windows Ollama server holding Qwen 3.5 9B warm in VRAM with a 30-minute keep-alive. Inside WSL2 Ubuntu, mirrored networking lets Linux Pi talk straight to that same Windows Ollama at localhost:11434 — no duplicate 17 GB model downloads, no second server fighting over my RTX 5070 Ti.",
    "The first problem I wanted to solve was cost without babysitting. I set up @erikenz/pi-model-fallback (after auditing its entire 10-file source tree first) with a virtual default model called fallback/builder: Moonshot Kimi K3.1 Pro first, falling back to local Qwen 3.8 27B and then Qwen 3.5 9B with a 30-minute cooldown on 429, quota, balance, or overload errors. I also added Antigravity ACP as an optional provider so I can pull in Gemini 4 models whenever a task warrants them, while keeping my Moonshot key strictly in a Windows user environment variable forwarded via WSLENV and never written to disk in Linux.",
    "Next, I rebuilt the WSL tmux launcher into a real 4-pane terminal wall inside one session: lead (Kimi, read-mostly planner and final reviewer), worker1 (free local Qwen 3.5 9B builder), worker2 (diff reviewer and docs writer), and shell (tests and lint). Dispatching a task creates a pre-dispatch git checkpoint tag, spins up real isolated git worktrees under ~/code/.worktrees on fast Linux ext4 (refusing /mnt/c), and writes a readable .swarm/<task>.json state file tracking branch, model, $0.50 Kimi budget cap, status, and cumulative cost.",
    "Before running any unattended agents, I audited and installed @gotgenes/pi-permission-system and pi-advisor-flow alongside my own local damage-control, purpose-gate, and tilldone extensions. Secrets (.env, ~/.ssh, auth.json, private keys), destructive shell commands, force-pushes, and any auto-merge or auto-push are hard-denied at the tool layer. Agents commit to isolated pi/<task> branches; I approve every merge.",
    "The real test was a sample swarm task: build a Python stdlib-only git repository summary CLI with unit tests and README examples. Lead planned it on Kimi for $0.0038. Worker1 generated the CLI and unittest suite on local Qwen 3.5 9B for $0.00 across 28,769 tokens. Shell ran unittest and caught two classic small-model bugs (swapped shortlog columns and a relative script path). Then the fail-gate gave me the best unscripted validation of the night: mid-fix, Moonshot returned a real provider error, pi-model-fallback automatically put Kimi into a 30-minute cooldown, silently routed the remaining six turns to local Qwen 3.8 27B at $0.00, uncovered a third bug in hot-file parsing, and brought all three tests to green in 0.11 seconds. Worker2 reviewed the diff and wrote README examples, and Lead produced a merge recommendation with concrete pre-release catches — total spend $0.0348 against a $0.50 cap, saving roughly 41% compared to running Kimi end-to-end.",
    "Finally, I bridged my other agents into the same execution engine. Any AI on Windows can orchestrate the WSL swarm through a single PowerShell wrapper (scripts/swarm.ps1), and a private GitHub Actions self-hosted runner running under WSL systemd lets Devin trigger the Legion swarm from the cloud by labeling a GitHub issue run-pi-swarm — zero open inbound firewall ports, returning work cleanly as draft PRs.",
    "The lesson matches what I have been learning all week: models are interchangeable; the harness, state files, worktree isolation, failover rules, and hard safety boundaries are what turn a chat box into a system I can actually trust."
  ],
  "highlights": [
    "Configured Kimi-first automatic failover (fallback/builder: Kimi K3.1 Pro -> local Qwen 3.8 27B -> Qwen 3.5 9B, 30m cooldown) plus Antigravity ACP across both Windows and WSL2 Pi.",
    "Built a 4-pane WSL2 tmux terminal wall (lead, worker1, worker2, shell) with real git worktrees on ext4, pre-dispatch checkpoint tags, and .swarm/<task>.json state tracking.",
    "Audited and enabled @gotgenes/pi-permission-system, pi-advisor-flow, and local damage-control/purpose/tilldone hooks: .env/.ssh denied, $0.50 Kimi task cap, zero auto-merge or auto-push.",
    "Proved live mid-task failover during a real sample build ($0.0348 total spend vs $0.50 cap, ~41% estimated savings vs Kimi-only) and connected Devin via a private WSL2 GitHub Actions self-hosted runner."
  ],
  "links": [
    {
      "label": "Build Log",
      "url": "https://sumoward.github.io/blog.html",
      "kind": "site"
    }
  ]
},
{
  "id": "ai-tools-league-table-best-best-value-and-super-budget",
  "timestamp": "2026-12-16 09:18 GMT",
  "isoDate": "2026-12-16T09:18:44Z",
  "title": "The AI Tools League Table: Best, Best Value, and Super-Budget",
  "tagLabel": "AI Tools · League Table",
  "categories": [
    "workflow",
    "reflections"
  ],
  "summary": "My league table of AI coding agents and harnesses: the best, the best value, and the super-budget path I can actually access, with entry prices and gating for each.",
  "body": [
    "Prices and benchmarks move fast; check before paying.",
    "I do not need the top tier of everything. I need a suite I can actually access, a path of good value through useful tooling, and the odd interesting different thing — Pi is a good example.",
    "Coding agents and harnesses, ranked:",
    "1. GitHub Copilot Fusion (max) — top Artificial Analysis Coding Agent Index, 60.1, $4.13/task. Entry / gating: Free/Pro $10; Fusion max on Pro+ $39 / Max $100.",
    "2. Antigravity CLI, Gemini 4 Neon/Carbon — 58.6 index; strong Google ecosystem. Entry / gating: free Hydrogen quota; Carbon/Neon with Google AI Pro/Ultra.",
    "3. Claude Code, Fable 5.2 / Opus 5.5 — best hard multi-file work, 58.5 index. Entry / gating: Pro $20, Max $100, Ultra $200; no free Claude Code.",
    "4. Devin Fusion / Devin Max — whole tasks back as PRs, parallel managed Devins. Entry / gating: Pro $20, Max $200.",
    "5. Codex, GPT-6.2 Sol — best value: about $0.90/task in one index. Entry / gating: included in ChatGPT plans, Plus $20.",
    "6. Pi — minimal MIT harness, four tools, bring any model. Entry / gating: free; I pay for the model/API or run it locally.",
    "7. Muse — personal agent, automations, trackers, memory. Entry / gating: free tier; Power/Maximum paid.",
    "8. Grok Build, OpenCode, Cline, Aider — editor / open-source alternatives. Entry / gating: free tiers; paid from $8-10.",
    "New computer-use agents",
    "OpenAI Skydive is the boxed-off example: macOS ChatGPT, Pro/Business Premium, initially not EEA/UK/Switzerland for Pro, metered hours per week, Fastest only on the dearest tier. Google Gemini Agent is the counterpoint: background delegation, initially limited countries. In Ireland, I will watch both; I do not need to buy a Mac or a top tier just for Skydive yet.",
    "Super-budget, still easy",
    "Muse free, Pi + a cheap/local model, Antigravity free quota, Copilot Free, Codex in a plan I already have, OpenCode free models. The trick is routing: cheap model for routine work, frontier model only when the task earns it.",
    "Sources: Artificial Analysis via AI Agents Info, 6 Dec 2026; Terminal-Bench 4.1 summaries, 1 Dec 2026; vendor pricing checked in December 2026 round-ups. Benchmark cost per task is API cost, not subscription cost."
  ],
  "highlights": [
    "GitHub Copilot Fusion (max) tops my table on the Artificial Analysis Coding Agent Index at 60.1.",
    "Codex, GPT-6.2 Sol, is my best-value pick at about $0.90/task in one index.",
    "Pi is the interesting different thing: a minimal MIT harness where I bring any model.",
    "My super-budget path: Muse free, Pi with a cheap/local model, Antigravity free quota, Copilot Free, and Codex in a plan I already have."
  ]
},
{
  "id": "a-letter-to-ahmed-three-tunings",
  "timestamp": "2026-12-15 19:21 GMT",
  "isoDate": "2026-12-15T19:21:00Z",
  "title": "A Letter to Ahmed: Three Tunings — Automations, GitHub, and Ghost Buses",
  "tagLabel": "Letter · AI Agents & Civic Data",
  "categories": [
    "reflections",
    "shipping",
    "ux"
  ],
  "summary": "A letter on what I have built with Muse, Antigravity and Devin — automations and tracker spaces, a redesigned GitHub Pages and standardised repos, and the Dublin Bus ghost-buses archive, with tips worth stealing.",
  "body": [
    "I am writing this as a letter, not a launch announcement, because that is how it has felt: a few intense days of building, arguing with tools, fixing what they got wrong, and learning that the interesting part is rarely the model. It is the system I wrap around it. I have been using three different agents heavily — Muse as my personal assistant and orchestrator, Antigravity on my own Windows machine and in my editor, and Devin as the autonomous software engineer I hand bounded coding jobs to — and I have learned more from where each one fails than from any demo.",
    "Think of what follows as three tunings of the same instrument — same strings, very different music. The first tuning is personal: automations, watches and tracker spaces that keep an eye on things so I do not have to. The second is public craft: my GitHub Pages site, my profile and roughly 150 repositories, and what happens when I try to bring order to that sprawl. The third is civic: a year of chasing Dublin Bus Route 14 ghost buses through Freedom of Information requests, and turning that pile of PDFs and spreadsheets into something anyone can check. Same tools, three very different kinds of work, and — this matters — three different levels of trust.",
    "1. The first tuning: things I can now do, and how I stop them becoming noise.",
    "Muse is the one I talk to all day. It has its own computer, it remembers context between conversations, and it can run scheduled work while I am doing something else. That last part changed my behaviour more than chat ever did. I now have watches running for rare-book bargains, for a leather jacket and boots in my size, for Dublin–Seville flights and hotels, for Friday music releases, for Omarchy plugin ideas nobody has built yet, for bills landing in my inbox, and for advanced guides to the very tools I am describing here. Each watch is report-only: it looks, it ranks, it emails me a copy because I always check email, and it buys nothing, books nothing and contacts nobody without my separate say-so. That boundary is the whole design. An agent that can spend or send on a schedule is a liability. One that can notice on a schedule is a superpower.",
    "The tracker spaces came from a simple embarrassment: I could no longer remember everything I had asked for. So I had Muse build me a dashboard with tabs for automations, outstanding items, configurations and AI credits, and a second tracker for the GitHub standardisation work, with mass-approve buttons that record my go-ahead. Unglamorous, yes — but it solves the real problem with agents. It is not capability. It is state. What is running? What is waiting on me? What did I approve? What is it costing? If I cannot answer those four questions at a glance, I do not have a system, I have a pile of chats.",
    "Antigravity plays a different role. It lives closer to my own machine: my Windows host, my virtual machines, my editor. I use it for work that needs local context — provisioning an Omarchy development VM, restructuring folders, running commands where my files actually are. Muse, by contrast, is better at the long-running, cross-service orchestration: email, calendar, Drive, GitHub, scheduled checks, and pulling several threads together into one consolidated update. Devin is the third flavour: I give it a repository and a well-scoped ticket, and it opens a pull request. It has shipped Chrome Web Store kits, privacy policies, CI workflows and README polish for me, and its code review caught a real flaw in one of my Android release workflows — signing APKs with a fresh debug key on every run, which would have made published updates get rejected. That is exactly the kind of boring, consequential catch I want from a reviewer.",
    "If you experiment, start smaller than I did: one watch, not ten, and make it report-only. Give every automation an explicit stop condition and a quiet mode, because an agent that messages you daily about nothing trains you to ignore it. Keep a tracker from day one, even if it is just a list, and put costs in it — credits and subscriptions are where enthusiasm quietly leaks money. Batch your approvals: I would rather review ten decisions once than click Allow forty times. And keep the agents in their lanes. The moment I asked one tool to do another tool's job — a browser agent to drive my desktop, a coding agent to manage my inbox — I got friction. Orchestrator, local pair-programmer, autonomous ticket-taker: that division of labour is the experiment I would recommend you copy first.",
    "2. The second tuning: GitHub Pages, 150 repositories, and the discipline of a standard.",
    "My GitHub had become a lab notebook with the pages stuck together: about 150 public repositories, language experiments, egg timers, Omarchy plugins, Chrome extensions, Android apps, hiring-test solutions, and a blog whose links were hash fragments that shared badly. So I had Muse audit the lot first — how many had real READMEs, licences, CI, wikis, screenshots — before changing anything. Audit before automation. The numbers were humbling, and they turned a vague feeling of mess into a work list I could actually finish.",
    "Then I set a standard and worked in passes: flagship repositories first, then the low-hanging fruit, then scaffolds for the empty future repositories so a new idea starts life with a README, licence, contributing guide, security policy and wiki seeds instead of a blank page. I hit GitHub rate limits, staged the remaining work locally, and rebooked the finish rather than hammering the API — another lesson worth stealing: an agent that respects a 429 and resumes tomorrow beats one that gets your account throttled. I also learned to be careful with boilerplate. When a template code of conduct appeared in my repositories without my choosing its wording, I objected; licence and conduct text are my decisions, not a default an agent should sprinkle at scale. Automation should amplify my judgment, not replace the parts of it I care about.",
    "The site itself got the same treatment. I redesigned sumoward.github.io, fixed the blog so every post is a real static page with proper metadata, an RSS feed and a sitemap, changed the writing to first person singular because it is my lab and my name on it, featured the ghost-buses work prominently, refreshed stale counts, added connect links, and pinned the six repositories that best represent what I do now: the ghost-buses archive, the Omarchy VM, the meeting HUD, the egg timer, the bill splitter and the text fixer. None of that is technically hard. All of it is the difference between a pile of repositories and a body of work a stranger can actually navigate. If you take one idea from this section, Ahmed, take that: curation is a feature, and agents are very good at the tedious half of it once you tell them what good looks like.",
    "3. The third tuning: ghost buses, or what agents are for when the stakes are public.",
    "Route 14 is my bus route, and for about a year I have been pursuing the buses that appear on the real-time display and then never arrive — ghost buses. I filed Freedom of Information requests with the National Transport Authority, collected decision letters, schedules of records, performance workbooks and quarterly real-time accuracy audits, and pressed public representatives and the Information Commissioner for honest reporting. The figures I have cited publicly — thousands of complaints, and Route 14 losing a percentage of its scheduled kilometres well above the permitted limit — come from those released records, and I wanted anyone to be able to recompute them rather than take my word for it.",
    "So I published the archive as a public repository, sumoward/dublin-ghost-buses, with a wiki explaining the key findings, timeline, data guide and glossary, and a GitHub Pages site in front of it. This is where the agents earned their keep and where I kept them on the shortest leash. They were excellent at collating scattered folders, deduplicating packs, spotting contradictions between decision letters and workbooks, and scanning everything for personal data before publication — and that scan mattered, because the pack contained things that must never be public, and I redacted them and verified zero hits before anything shipped. But strategy, primary verification, redaction calls and every external letter stayed human-owned. My rule, which I wrote into the repo, is simple: use AI for collation and inconsistency-spotting, not for truth. In civic work, a fluent summary that is wrong is worse than no summary at all.",
    "So that is my answer, in the end, to what these tools are for. Muse notices and orchestrates. Antigravity works where my machine and my files are. Devin takes bounded engineering tickets and reviews like a pedant, which I mean as praise. I decide what is true, what is public, what gets bought and what gets sent. The automations give me back attention, the trackers give me back state, the standard gives my public work a shape, and the archive gives a year of frustration a form other people can build on. Try the small version: one report-only watch, one tracker, one standard applied to ten repositories, one pile of your own evidence made checkable. Then tell me where your agents surprised you. I suspect, as with mine, it will be in the failures first.",
    "Yours, Brian"
  ],
  "highlights": [
    "Three tunings: personal automations and tracker spaces, GitHub Pages and repository standardisation, and the Dublin Bus ghost-buses FOI archive.",
    "Muse orchestrates and watches, Antigravity works locally, Devin takes bounded coding tickets — report-only by default, with buying, booking and sending always needing a separate go-ahead.",
    "Audit before automation, batch approvals, track credits and state, and respect rate limits instead of hammering APIs.",
    "For civic data: agents collate, cross-reference and scan for personal data, while verification, redaction and external claims stay human-owned."
  ],
  "links": [
    {
      "label": "Dublin Ghost Buses Archive",
      "url": "https://github.com/sumoward/dublin-ghost-buses",
      "kind": "repo"
    },
    {
      "label": "Ghost Buses Wiki",
      "url": "https://github.com/sumoward/dublin-ghost-buses/wiki",
      "kind": "wiki"
    },
    {
      "label": "GitHub Profile",
      "url": "https://github.com/sumoward",
      "kind": "repo"
    },
    {
      "label": "Site AI Lessons Learned",
      "url": "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned",
      "kind": "wiki"
    }
  ]
},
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
