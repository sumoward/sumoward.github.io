// Live Build Log entries for https://sumoward.github.io/blog.html
// Ordered newest-first. Add new entries at the top of this array.
// Voice: first person singular ("I"/"my") by default; keep "we" only for
// direct quotes, family/household, reader-inclusive phrasing, or genuine
// co-authorship.
// After editing, run: python3 scripts/generate_blog.py
// (regenerates blog/<slug>.html pages, feed.xml, sitemap.xml, robots.txt)
const BUILD_LOG_POSTS = [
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
