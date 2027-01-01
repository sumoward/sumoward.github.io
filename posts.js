// Live Build Log entries for https://sumoward.github.io/blog.html
// Ordered newest-first. Add new entries at the top of this array.
// Voice: first person singular ("I"/"my") by default; keep "we" only for
// direct quotes, family/household, reader-inclusive phrasing, or genuine
// co-authorship.
// After editing, run: python3 scripts/generate_blog.py
// (regenerates blog/<slug>.html pages, feed.xml, sitemap.xml, robots.txt)
const BUILD_LOG_POSTS = [
  {
      "id": "how-a-linux-laptop-helped-me-fix-my-home-network",
      "timestamp": "2027-01-01 16:52 GMT",
      "isoDate": "2027-01-01T16:52:00Z",
      "title": "How a Linux Laptop Helped Me Fix My Home Network",
      "tagLabel": "Home Network · Linux · Agents",
      "categories": [
          "workflow",
          "shipping"
      ],
      "summary": "I changed internet provider and ended up with two home networks and gigabit speed that was not reaching my office. An old Dell running Omarchy helped me map it, simplify it to one network, and measure 887 Mbps wired in the office.",
      "body": [
          "I changed internet provider some time ago. I never went back and worked out what that change had done to the network in the house. It turned out it had left me with two problems.",
          "The first problem was that I had two networks, not one. The second was that the full power of my gigabit connection was not reaching the office.",
          "I wanted two things. I wanted one network across the house, and I wanted the speed I pay for in the office.",
          "To find out what was actually going on, I used an old Dell laptop running Omarchy, a Linux setup based on Arch. From inside the house, the agent on the Dell connected to the TP-Link equipment and helped me diagnose it from the terminal.",
          "![The desk at the centre of it. I have obscured every screen.](https://sumoward.github.io/assets/home-network/01-desk-setup-screens-obscured.svg)",
          "## First, draw the map",
          "I started with a list, not a fix. What is on the network, what is it, and how is it connected?",
          "The Dell found the provider's router, both TP-Link boxes and about ten other devices: computers, tablets, a TV, smart displays and lights. That map gave me a short list of things to check.",
          "## One network instead of two",
          "There were three boxes to reconcile: the provider's router and two TP-Link boxes. The newer TP-Link box can work as a router or as a simple access point. I already had a router, so I switched the box to access point mode.",
          "Now one router hands out every address, and the Wi-Fi boxes only do Wi-Fi. Everything is on the same network, so devices can find each other wherever they connect.",
          "The physical route is simple. Fibre comes into the house to the provider router, then on to the TP-Link box. From there, a LAN cable goes into the wall, out through the garden and into the office, giving me a gigabit connection at the desk. The office also has Wi-Fi on the same network name, so I can move between house and office with continuity instead of joining a separate network.",
          "## Finding the slow parts",
          "A network path is only as fast as its slowest part. The Dell helped me find two parts with a hard limit: the old access point, whose network port tops out at 100 Mbps, and the TV, whose wired port is also limited to 100 Mbps. That second one sounds bad, but 4K streaming needs roughly 15 to 25 Mbps, so it does not matter.",
          "That is a useful lesson. Not every slow port is a problem. It depends on what I use it for.",
          "Cables can do the same thing. One damaged wire or an old switch can quietly drop a fast connection to 100 Mbps. The quick test is to download something: if I get well over 100, the cable is fine.",
          "## The numbers",
          "To put figures on it, I measured the Dell on Wi-Fi, then my main PC in the office on a wired connection, on the same day.",
          "On Wi-Fi, the Dell downloaded at 308 to 406 Mbps on one stream and about 346 Mbps on four streams, uploaded at 102 Mbps, and showed about 2 ms delay to the router and 16 ms to the internet.",
          "Wired in the office, my main PC downloaded at 606 to 701 Mbps on one stream, 491 to 836 Mbps on four streams and 887 Mbps on eight streams, uploaded at 105 Mbps, and showed about 1 ms delay to the router and 14 ms to the internet. No packets were lost in the delay tests on either machine.",
          "Three things stand out. The wired office connection gets close to the full speed: the best wired office result was 887 Mbps download, from a single eight-stream run, with 105 Mbps upload. A gigabit connection tops out at about 940 in real use, so there is very little left to find.",
          "How I test matters. The same wired PC gave anything from 491 to 887 Mbps, depending on the test. A short download on one stream finishes before the connection is up to speed. If a speed test looks low, I should run a longer one with several streams before blaming the network.",
          "Upload is the same either way. Both machines reached just over 100 Mbps, which suggests the limit is the broadband line and not anything in the house.",
          "This is not a strict before and after test, because these are two different computers. It does show what each kind of connection gives me today.",
          "## The bug that was not about speed",
          "The same session turned up a different kind of connection problem. A family Minecraft server had moved to a new address on the network. The server was running, but anything using the old address could not find it.",
          "The fix for that is to reserve an address in the router, so each important machine keeps the same one. That is next on my list.",
          "## What I would tell a friend",
          "When I change provider, I should go back and check what the new router did to the rest of the network. I should make a list of what is on the network before changing anything. I should use one router and put every other Wi-Fi box in access point mode. I should look for old equipment with 100 Mbps ports, and check whether it matters for what I do. I should use a cable for the desk where I need the most speed. I should test more than once, with more than one stream. And I should reserve addresses for anything other devices need to find.",
          "I now have one network, from the front of the house, through the garden, to the back office. Everything connects to it. I stream Spotify across it, control the Hue lights, and control the heating in both the office and the house. The tablets are all on it too.",
          "An old laptop, a terminal and some patience told me more than a new router would have."
      ],
      "highlights": [
          "One router hands out every address; Wi-Fi boxes only do Wi-Fi.",
          "Best wired office result: 887 Mbps download and 105 Mbps upload.",
          "Old 100 Mbps ports only matter if the device needs more.",
          "Reserve addresses for anything other devices need to find."
      ],
      "links": [
          {
              "label": "Omarchy",
              "url": "https://omarchy.org/",
              "kind": "repo"
          }
      ]
  },
  {
    "id": "i-put-guardrails-on-138-repositories",
    "timestamp": "2027-01-01 16:28 GMT",
    "isoDate": "2027-01-01T16:28:00Z",
    "title": "I Put Guardrails on 138 Repositories",
    "tagLabel": "GitHub · Guardrails · Agents",
    "categories": [
      "workflow",
      "shipping"
    ],
    "summary": "I spent part of New Year's Eve putting branch rulesets on 138 GitHub repositories: 38 strict, 100 light, one empty wiki skipped, and an honest caveat about private-repository enforcement.",
    "body": [
      "I spent part of New Year's Eve doing the least glamorous work in software: tidying up after myself. Not a new feature, not a launch — guardrails. By the end of it, 138 of my GitHub repositories had branch rulesets active, and I had a much clearer picture of which of my projects I actually trust myself with.",
      "![138 Active rulesets. One private, empty wiki skipped: no branch to protect yet.](https://sumoward.github.io/assets/guardrails-138/01-ruleset-split.svg)",
      "The split tells the story. Thirty-eight repositories got the strict treatment: my Pi Swarm, Spot Ghost Buses, the five World Clock repos, twenty Omarchy plugins, my JetBrains theme, and a handful of others I would genuinely miss. On those, you cannot delete the main branch, you cannot force-push over it, and changes come through a pull request with conversations resolved. I kept an admin bypass for myself, because I am still the person who has to fix things at midnight, but the default path is now the careful one. The other hundred repositories got the light treatment — no deletions, no force-pushes — which is the right level for blog posts, learning exercises, and the long tail of small experiments. One repository got skipped entirely: a private, empty wiki with no branch to protect yet. Even my tidying has a to-do list.",
      "![Strict for projects I would miss. Light for the blog, learning exercises and experiments.](https://sumoward.github.io/assets/guardrails-138/02-strict-vs-light.svg)",
      "I also finished the smaller jobs that had been nagging at me. Sponsorship links are now in place across my main projects, with a default funding file so new repositories inherit them instead of me remembering each time. My GitHub profile got its first proper refresh in a while on New Year's Day: the Multi-Region Clock is featured, the pinned repositories reflect what I am actually building, and an old egg timer made way for the JetBrains world clock. None of that is exciting. All of it is the difference between a profile that describes my work and one that describes my work from six months ago.",
      "Here is the honest caveat, because there usually is one: rulesets on private repositories are not enforced on my current plan without a team upgrade. GitHub told me so, plainly, and I would rather repeat that warning than pretend 138 green ticks mean 138 locked doors. The public repositories — the ones other people can see, clone, and contribute to — are protected in the way I intended. The private ones have the rules written down, ready, but enforcement is a paid step I have not taken. Knowing exactly where the protection stops is worth more than a false sense of completeness.",
      "What I take from a day like this is that maintenance is not the opposite of building; it is what makes building safe to continue. I run several AI agents against these repositories now, and agents move fast. Fast is only good if the rails are already in place before something heads for the edge. I would rather spend one quiet day putting guardrails on everything than one loud day restoring a branch I deleted by accident — or that an eager agent tidied away on my behalf.",
      "![Change, pull request, resolve, merge. Admin bypass only, for midnight fixes.](https://sumoward.github.io/assets/guardrails-138/03-workflow.svg)",
      "So that is my start to the year: not a resolution, a ruleset. The repositories are protected, the profile is current, the sponsorship buttons work, and the one empty wiki is still waiting for its first page. Some of that will need doing again by spring. That is fine. Tidying is not a project you finish; it is a habit you keep, and today, at least, the habit held."
    ],
    "highlights": [
      "138 Active branch rulesets: 38 Strict and 100 Light.",
      "Strict blocks deletion and force-push and requires a pull request with conversations resolved.",
      "Private-repository rulesets are written down but enforcement needs a Team upgrade.",
      "Fast agents need rails in place before something heads for the edge."
    ],
    "links": [
      {
        "label": "GitHub rulesets",
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets",
        "kind": "repo"
      },
      {
        "label": "My GitHub profile",
        "url": "https://github.com/sumoward",
        "kind": "repo"
      }
    ]
  },
  {
    "id": "i-asked-an-ai-to-sort-out-minecraft-for-my-family",
    "timestamp": "2026-12-31 23:02 GMT",
    "isoDate": "2026-12-31T23:02:00Z",
    "title": "I Asked an AI to Sort Out Minecraft for My Family",
    "tagLabel": "Minecraft \u00b7 Family \u00b7 Agents",
    "categories": [
      "workflow",
      "shipping"
    ],
    "summary": "My boys play Minecraft on tablets and I play on a computer, and the two editions do not talk to each other. On New Year's Eve I talked Claude through fixing that, made the tablets safe for children, and learned why two AIs should not work on the same machine at once.",
    "body": [
      "![A sunny hillside in our shared Minecraft world, seen from a tablet](https://sumoward.github.io/assets/minecraft-family/0-main-world-hillside.svg)",
      "My two boys play Minecraft on tablets. I play on a computer. For a long time that meant we could not actually play together, which rather defeats the point of a family game. On New Year's Eve I decided to fix it, mostly by talking. I had a voice call open with Claude, an AI assistant running on my Legion gaming laptop, and I described what I wanted, plugged in tablets and typed the passwords myself. It did nearly everything else. About three hours later, all of our tablets could join the same worlds.",
      "## Two Minecrafts that do not talk",
      "The underlying problem is that there are two editions of the game. Computers often run Java Edition; tablets and phones run Bedrock Edition, and they do not talk to each other. Three free tools bridge the gap: Paper runs the Java server, Geyser translates for Bedrock players, and Floodgate lets those players in without a Java account. I now run two servers at home, each with its own world. The Legion is the main one. An older Dell laptop running Omarchy Linux is the spare, which suits it \u2014 it has become the house machine for exactly this kind of job.",
      "![The spare laptop's world by moonlight, with a turtle beach in the distance](https://sumoward.github.io/assets/minecraft-family/1-shared-world-by-moonlight.svg)",
      "## Everything around the game was the problem",
      "The game software was never the hard part. Everything around it was, and it arrived as a stack of small faults, each hiding the next. A tablet was knocking on the Java door when Bedrock uses a different port. The Dell had moved from one home Wi-Fi network to another and a tablet still had its old address. My Legion had two network connections at once and tablets stalled halfway through joining until the server was tied to one address. The main server only lets in named players, and at first the guest list had nobody on it. Microsoft sign-in failed several times and then simply worked, for reasons I still do not know. And one tablet read every button aloud and needed two presses for everything, which turned out to be a single accessibility setting: Text To Speech For UI.",
      "Claude made mistakes too, and I would rather record them than pretend otherwise. Its first backup never ran, because a safety check counted itself as a running server. It opened the wrong app on a tablet. At one point it mistyped an address and briefly blamed the network. What I liked was that it said so each time, plainly, and then fixed it. That is the behaviour I want from an agent working in my house.",
      "I also learned, the direct way, not to let two AI assistants work on the same machine at once. Tokenator, my other assistant, had independently started building its own server on the Dell while Claude was fixing the original. Two competent agents, one laptop, no shared plan. Nothing was harmed, but it is exactly the kind of collision my blackboard rules exist to prevent, and I had not applied them to the family Minecraft server.",
      "## Making the tablets safe took longer, and mattered more",
      "The part that took longest was not Minecraft at all. Both tablets had been signed in as me, with my email, my files and a web browser one tap away, and that had to change before any of this was a good idea. I agreed the games first: the AI listed everything installed with how long it had been played, I decided what could stay, and it removed nothing on its own. Then we switched off what the boys do not need \u2014 email, cloud files, photos, messages, browsers and AI apps \u2014 without deleting anything, so I can bring any of it back. The home screens now show their games and a few video apps and nothing else, notifications are off apart from the clock, and each boy has his own child account in my Microsoft family group, with multiplayer allowed, video chat blocked, and player names that say nothing about who they are. The servers themselves stay at home and are not open to the internet.",
      "Then we made the tablets feel like theirs. Each has its own theme, drawn for him that night: one a block landscape, the other a floodlit football pitch. That detail mattered more to them than anything in the server configuration, which is probably as it should be.",
      "![One tablet's games page, with a block landscape theme](https://sumoward.github.io/assets/minecraft-family/2-block-theme-games-page.svg)",
      "![The other tablet's home page, with a football theme](https://sumoward.github.io/assets/minecraft-family/3-football-theme-home-page.svg)",
      "## What I would tell another parent",
      "Spending comes first: use a child account, turn on purchase approval, and do not save a card on it. Allowing multiplayer allows all of it \u2014 the setting that lets a child join your home server also lets him join public ones, so that needs a conversation, not just a toggle. Switched off is not locked, either; a curious child can find these settings, and parental controls with a PIN are what actually hold. And YouTube Kids is not YouTube. The full app needs its own decision.",
      "## Was it worth using an AI?",
      "Yes. No single step was hard. The difficulty was six small faults at once, each masking the next, on a night when I wanted to be a parent rather than a network engineer. The AI read the logs, tested one idea at a time and kept going. My part stayed the part that should stay with a parent: choosing the games, setting the rules, and typing the passwords myself.",
      "Now we can all walk into the same world. That was the point."
    ],
    "highlights": [
      "Paper, Geyser and Floodgate let Java and Bedrock players share one home server.",
      "The faults were all around the game: ports, addresses, sign-ins and one accessibility setting.",
      "Two AIs on one machine collided; the blackboard rules apply to family projects too.",
      "Child accounts, purchase approval and a PIN matter more than the server setup."
    ],
    "links": [
      {
        "label": "Paper",
        "url": "https://papermc.io/",
        "kind": "repo"
      },
      {
        "label": "Geyser",
        "url": "https://geysermc.org/",
        "kind": "repo"
      },
      {
        "label": "Floodgate",
        "url": "https://geysermc.org/wiki/floodgate/",
        "kind": "wiki"
      }
    ]
  },
  {
    "id": "i-built-a-switchboard-so-i-can-talk-to-my-ais-by-name",
    "timestamp": "2026-12-31 08:53 GMT",
    "isoDate": "2026-12-31T08:53:00Z",
    "title": "I Built a Switchboard So I Can Talk to My AIs by Name",
    "tagLabel": "Voice · Agents · Pi Swarm",
    "categories": [
      "workflow",
      "shipping"
    ],
    "summary": "I built a Switchboard so one spoken call directs my agents by name — Tokenator, Claude, Paul, Antigravity, the Pi Swarm — with a default-deny privacy gate for cloud lanes. The code is merged; the real spoken-call test is still mine to run.",
    "body": [
      "I work with several AIs at once, and for a while the bottleneck was embarrassingly simple: I could not easily tell the right one what to do. I would dictate a thought, then have to stop, find the correct window, paste it in, and hope I had not sent a coding job to the agent that runs my calendar or a household question to the one that writes code. The agents were getting faster. I was becoming the manual switchboard, and I was not very good at it.",
      "So I built an actual Switchboard. The idea is one spoken call in which I direct my agents by name — Tokenator, Claude, Paul, Antigravity, the Pi Swarm — and each instruction goes to the agent I named, and only that agent. If I name somebody else, the others stay silent. If I say stop, they stop. That sounds trivial until you have lived with several eager assistants all answering at once, or worse, one of them cheerfully acting on a sentence that was never meant for it.",
      "The build itself was a lesson in how I want this kind of work done. All twenty-four parts were finished for $0, using local speech rather than a paid service, because I would rather judge a free local model honestly before paying for a shinier one. The work landed in pieces I could review: one pull request merged, then another recording ten finished jobs and adding a privacy gate, then a live-fixes pull request after that. The privacy gate matters to me more than the voice trick. It is default-deny for cloud lanes, so private or unclassified work cannot drift off to a cloud model just because routing was convenient. My rule is simple: cloud AI gets public repositories only, and anything else needs my explicit say-so.",
      "I also learned, again, that the small behaviours are the product. A bare name spoken into the room should expire after thirty seconds, not sit there waiting to capture some unrelated sentence minutes later. Hanging up should clear the slate. Cancelling a job should not generate duplicate news about the cancellation. None of that makes a good demo. All of it decides whether I will still be using the thing in February.",
      "Here is the honest part: I have not yet done the real spoken-call test. The code is merged and the checks pass, but that is not the same as me standing in my office talking to five agents and having the right one answer. I have a forty-line speech test ready for exactly that, and my pass mark is at least thirty-eight lines routed correctly with none sent to the wrong agent. Until I run it, Switchboard is a promising build, not a proven habit, and I would rather say that plainly than declare victory early.",
      "That, I think, is where this is all heading. Not one AI that does everything, but a small team of them, each with a job, coordinated by a human who can talk to them the way he would talk to people in a room: by name, one at a time, with clear rules about what stays private. I am not there yet. But the switchboard is built, and the next step is mine — I have to pick up the phone and talk."
    ],
    "highlights": [
      "One spoken call, agents directed by name, only the named agent acts.",
      "All twenty-four parts finished for $0 with local speech.",
      "Privacy gate is default-deny for cloud lanes: cloud AI gets public repositories only.",
      "Honest status: merged and checked, real spoken-call test not yet run; pass mark 38 of 40 lines, none to the wrong agent."
    ],
    "links": [
      {
        "label": "Pi Legion Setup",
        "url": "https://github.com/sumoward/pi-legion-setup",
        "kind": "repo"
      }
    ]
  },
  {
    "id": "i-let-my-gaming-laptop-build-its-own-coding-swarm",
    "timestamp": "2026-12-30 18:02 GMT",
    "isoDate": "2026-12-30T18:02:00Z",
    "title": "I Let My Gaming Laptop Build Its Own Coding Swarm",
    "tagLabel": "Pi Swarm · Local LLM · Agents",
    "categories": [
      "workflow",
      "shipping"
    ],
    "summary": "I built Pi Swarm around the gaming laptop I already have: a lead agent, workers in isolated worktrees, tests and an eval gate before anything reaches me, and a ledger that proves what built what and what it cost. Free and local first, and nothing merges without me.",
    "body": [
      "I had a gaming laptop, a local model, and a simple question: how much useful software can I build without paying per token?",
      "My answer so far is Pi Swarm. I run a lead agent that plans and delegates, workers that build in isolated git worktrees so they cannot trample each other, and a verification step that runs tests before anything reaches me. I watch the panes. I set the budget. I decide what merges. Nothing merges without me.",
      "## Free and local first",
      "I built Pi Swarm around the machine I already have. On my Legion, Basalt serves a local Qwen model (basalt/qwen4) and Pi runs the agents against it on loopback. My code and prompts stay on my machine for everyday work, and I do not get a per-token bill for that lane. I keep Ollama and tmux as a rollback, and I treat paid models as optional escalation behind explicit caps — useful sometimes, never the default.",
      "That positioning matters more to me than any single model. Models change every few weeks. A thin layer that routes work, checks it, and records what it cost survives the churn. I do not need another general orchestrator. I need policy, routing, evaluation, and a ledger, on hardware I own.",
      "## Pi Swarm enhancing Pi Swarm",
      "My motto for the project is simple: Pi Swarm enhancing Pi Swarm.",
      "I want the swarm to build itself in the open, mostly with free local models, with occasional paid help for review or hard problems. That only means anything if I can prove what built what. So I added a build/model ledger: each build records the provider, the exact model, whether it was free, local, subscription, or paid, what it cost when that is known, and how it turned out.",
      "I am strict about one rule in that ledger: I claim $0 only when the recorded cost is explicitly zero. Unknown stays unknown. I would rather publish a smaller honest number than a bigger invented one.",
      "## The first factory run",
      "Single-feature mode is still my default: I give the swarm one job and it splits the work across workers. Factory mode is the opt-in step up, where I hand it several features at once, each in its own worktree, with file-ownership hints, cost caps, a kill switch, and an eval gate before anything joins the merge queue.",
      "On 21 December 2026 I ran live supervised factory runs on the Legion: lead plus three workers, all on the free local lane. I ended the day with eight factory features merged and proven $0 in my ledger — three in the Pi Swarm repo itself and five for my Spot Ghost Buses app. Each run stopped at the merge queue, exactly as I designed it to. I am not claiming unattended trust. I am claiming supervised runs, on my own hardware, with no paid lane touched.",
      "## What I learned",
      "I learned that evaluation is the hard part. An easy test suite flatters a local model. I had to build harder multi-file tasks, a warm-up gate so a cold model does not fail on loading time, and scoring that leaves blocked runs unscored instead of quietly counting them either way.",
      "I also learned that visibility is a feature. A read-only status API, a ledger page, and a factory summary mean I can see the queue, the current task, the blocked items, and the cost from my phone without giving any of those surfaces the power to merge or spend.",
      "## The reboot that broke everything",
      "By late December every test was green. Then I restarted the laptop, and the swarm did not come back.",
      "The model was running, but under the wrong name, so every other part refused to talk to it. Behind that was a second fault: my agents started while the model was still loading, were turned away, and quit. Behind that was a third. My update script had never copied one small settings file, so the agents would have quit anyway.",
      "None of my tests had caught any of this, because each one checked a part on its own. What failed was the order things happen in on a cold machine in the middle of the night.",
      "I worked through it with Claude Code: it traced the faults, wrote the fixes and ran the checks, and I decided what merged. After the third fix I restarted again and kept my hands off the keyboard. Twenty-nine seconds after the start-up task began, the model was answering. The agents, the queue and the dictation were all back.",
      "## Two models, one graphics card",
      "My speech-to-text and my coding model both wanted the graphics card, and there is not room for both. I had been treating that as a choice. It was not. Speech-to-text runs well enough on the processor: a short clip takes a few seconds instead of a fraction of one, and it no longer takes anything from the agents.",
      "Testing it with real speech instead of a stand-in found one more bug. My voice page was waiting minutes for the copy I had switched off before it tried the one that was running.",
      "## Being honest about free",
      "Free has limits, and I would rather say so. Of the first 38 jobs in my queue, 20 finished and 18 failed. Half the ones that finished were small checks. Most of the ones that failed were bigger features that ran out of room or stopped partway.",
      "That tells me what the local model is for: small, clear jobs with a real test at the end, run as often as I like, for the price of the electricity. It does not replace the paid agents. It means I can keep them for the work that needs them.",
      "## Where I take it next",
      "The next idea is to let a job move on by itself. It would start free on my laptop, and only if it fails its tests would it go to the next account where I still have something to use. When everything is used up, it would come home to the local model, which never runs out. That is a plan, not a feature. First I want the swarm to write down when it would have moved, so I can see if it is worth building.",
      "I want a lighter path for lesser machines, so a small laptop can still act as the control plane even when it cannot run a useful coding model itself. I want the eval gate to earn more trust before I let factory mode run with less supervision. And I want every future claim I make about cost to come straight out of the ledger.",
      "I started with a gaming laptop and a question about cost. I now have a swarm that helps build itself, proves what it spent, and still waits for me at the merge button. That is the trade I wanted."
    ],
    "highlights": [
      "Free and local first: Basalt serves a local Qwen model on my Legion, with Ollama and tmux as rollback and paid models only as capped escalation.",
      "Pi Swarm enhancing Pi Swarm: the build/model ledger records provider, model, free/local/paid status, cost and outcome — $0 only when explicitly recorded as zero.",
      "First live supervised factory runs, 21 December 2026: eight features merged and proven $0 in the ledger — three in Pi Swarm itself, five for Spot Ghost Buses — each stopping at my merge queue."
    ],
    "links": [
      {
        "label": "sumoward/pi-legion-setup",
        "url": "https://github.com/sumoward/pi-legion-setup",
        "kind": "repo"
      },
      {
        "label": "sumoward/spot-ghost-buses",
        "url": "https://github.com/sumoward/spot-ghost-buses",
        "kind": "repo"
      }
    ]
  },
  {
    "id": "i-turned-an-old-kindle-into-a-status-screen-for-my-coding-swarm",
    "timestamp": "2026-12-30 17:57 GMT",
    "isoDate": "2026-12-30T17:57:37Z",
    "title": "I Turned an Old Kindle Into a Status Screen for My Coding Swarm",
    "tagLabel": "Pi Swarm · Kindle · E-ink",
    "categories": [
      "shipping",
      "workflow",
      "reflections"
    ],
    "summary": "I turned an old Kindle 4 into an e-ink status screen for my coding swarm. It works, and most of the three days went on finding out that something we believed was not true.",
    "body": [
      "My gaming laptop runs a small swarm of coding agents. They pick up jobs from a queue, build things, test them, and sometimes fail. To see how they were doing, I had to open a page on the laptop.",
      "I also had an old Kindle 4, the kind with buttons and no touchscreen. E-ink is easy to read across a desk and uses very little power. So I asked Claude to help me turn it into a screen that shows the state of the swarm all day.",
      "It works. It took from 28 to 30 December, and very little of that time went on drawing the screen. Most of it went on finding out that something we believed was not true.",
      "![The finished dock for real: my old Kindle showing Pi Swarm running, Legion up, Basalt up (qwen4)](https://sumoward.github.io/assets/kindle-swarm/kindle-dock-real-photo.svg)",
      "![A drawing of the finished dock. The picture on its screen is a real one from the server.](https://sumoward.github.io/assets/kindle-swarm/kindle-mock-finished-dock.svg)",
      "## How it works",
      "The swarm already had a status page that only the laptop itself can read. A small Python server reads that page, keeps the counts, and draws them as a plain black-and-white picture. Every five minutes the Kindle asks for the latest picture and shows it.",
      "![How it works: Pi Swarm counts go to a dock server on the gaming laptop, which draws a picture; the old Kindle asks every five minutes, with a password, and shows the picture. Everything stays on the home network.](https://sumoward.github.io/assets/kindle-swarm/kindle-mock-how-it-works.svg)",
      "On the Kindle, a community jailbreak lets me run KOReader, a free reading app. A plugin for it, made for a dashboard product called TRMNL, does the fetching. We pointed the plugin at my own server.",
      "I set some rules at the start. The screen shows a summary only, never the text of a job. Nothing is reachable from the internet. The Kindle has to send a password with each request, and one firewall rule lets in that one device.",
      "## What went wrong",
      "## We celebrated the jailbreak before it had happened",
      "I thought I could see the sign that the jailbreak had worked, and Claude wrote it down as a success. Later that day it looked at the Kindle's files over USB. The jailbreak had not run at all.",
      "The log now has a correction in it, and after that each step was checked over USB before it was called done. The jailbreak was confirmed late that night.",
      "Lesson: seeing what you hoped to see is not a check. Look for the thing the step was supposed to change.",
      "## The addresses moved",
      "The server was set up with the laptop's address on my home network. Then the office network failed, and once it was fixed the laptop had a different address. The server could not start on an address the laptop no longer had. It kept trying, and by the time we fixed it, it had restarted more than 3,600 times.",
      "When the Kindle finally joined the Wi-Fi, I read its address out. It was the laptop's old one. The router had given it to the Kindle.",
      "Lesson: if two devices need to find each other, reserve their addresses in the router first. I still have not done this, so it could happen again.",
      "## The Kindle was plugged in, but it wasn't sharing its files",
      "To change one line in a settings file, the Kindle had to show up on the laptop as a drive. I said it was plugged in, and it was. Windows could see a Kindle, but not its storage.",
      "The useful clue was the time Windows had last seen it connect, which had not changed between attempts. Closing KOReader, going back to the Kindle's home screen and plugging it in again fixed it.",
      "Lesson: \"connected\" can mean several things. Ask the computer what it can see, and when it last saw it.",
      "## The numbers were right and still misleading",
      "The first screen said nine jobs were queued and 22 had failed. I asked whether that was accurate. It was, and it still gave the wrong idea.",
      "Seven of the nine queued jobs were scraps of my own speech. I talk to the swarm by voice, and it had saved things like \"Mm\" and \"Hello, can you hear me okay\" as work to do. The 22 failures were a running total going back ten days, and most of those jobs had since been redone successfully.",
      "We cancelled the scraps and changed the failure count to cover the last 24 hours.",
      "Lesson: a number on a wall should tell you whether to do something today.",
      "## Our own safety filter hid the answer",
      "Under the numbers, the screen said \"unknown\" where the current job should have been. The server hides anything that looks like a password or a key, and the job's long ID looked like one.",
      "The filter was doing its job, so we left it alone. The screen now shows the stage the job has reached, such as \"build: running\", using a short list of fixed words.",
      "![Eleven minutes apart. Clearing the voice scraps emptied most of the queue, and the new wording did the rest.](https://sumoward.github.io/assets/kindle-swarm/kindle-mock-before-after.svg)",
      "## What I would do first next time",
      "Reserve the addresses in the router before setting anything up.",
      "Check the default settings of any plugin before turning it on. This one would have sent my password to someone else's server if we had started it before changing the address.",
      "Get one real picture onto the real screen early. The best improvements all came in the few minutes after I could see it: the landscape layout, the 24-hour count and the job stage.",
      "Make the screen admit when it is out of date. Ours shows the time it was drawn, so a late clock means it has stopped.",
      "## What is not proven yet",
      "The Kindle has updated by itself, and the picture turns with it when I rotate it. It has not yet run for a whole day, and I have not checked the once-an-hour full refresh that stops old images lingering on e-ink.",
      "There is still one failure on the screen today. It is a job called \"Tell me about yourself\", which I never meant to ask for."
    ],
    "highlights": [
      "Seeing what you hoped to see is not a check. Look for the thing the step was supposed to change.",
      "Reserve device addresses in the router first — I still have not done this.",
      "A number on a wall should tell you whether to do something today.",
      "Get one real picture onto the real screen early."
    ],
    "links": []
  },
  {
    "id": "i-stopped-letting-one-platform-hold-my-ghost-buses-hostage",
    "timestamp": "2026-12-30 10:53 GMT",
    "isoDate": "2026-12-30T10:53:12Z",
    "title": "I Stopped Letting One Platform Hold My Ghost Buses Hostage",
    "tagLabel": "Spot Ghost Buses · Instagram · Dublin Bus",
    "categories": [
      "shipping",
      "reflections"
    ],
    "summary": "My automated reply checks on X have been blocked five times in a row, so I widened Spot Ghost Buses beyond one platform: a nine-post Instagram grid, Threads and TikTok next, LinkedIn held until 6 January, and exact-text approval before anything goes out.",
    "body": [
      "I started Spot Ghost Buses because I kept standing at a Dublin bus stop watching a bus count down on the sign and then vanish without ever arriving. I wanted evidence rather than anecdotes, so I asked for the numbers. The corrected figures I now use, from FOI 2026-0060, are these: 49 ghost buses out of 14,462 scheduled departures, which is 0.34%, and 305 no-shows out of the same 14,462, which is 2.11%. I got those figures wrong in public once, deleted the post, and corrected myself the same day. I do not intend to make that mistake again.",
      "For a while I put most of that work on X. That turned out to be a fragile plan. My automated reply checks there have now been blocked five times in a row, most recently this morning, and a campaign that depends on one platform behaving itself is not much of a campaign. If I cannot reach people where they are actually waiting, in the rain, watching a bus disappear from the board, then the evidence sits in a folder and helps nobody.",
      "So today I widened it. I built the first nine Instagram posts as a proper grid: what a ghost bus is, the FOI numbers in plain language, and how to report one in about thirty seconds, followed by explainers I can reuse rather than rewrite. That came to fifty slides, with captions and alt text, because a picture of a number is not accessible if nobody can read it. I also updated my X bio so the accounts point at each other instead of pretending the others do not exist.",
      "I am adding Threads and TikTok next, and I am being honest with myself about why. Threads suits the short, sympathetic reply to someone stranded at a stop. TikTok suits humour, and I think humour will travel further than outrage: people waiting, rain splashing up from the kerb, the particular silence when the sign goes blank. My rough split is seventy per cent humour and thirty per cent explainer. I have not created those accounts yet, and I have deliberately held the LinkedIn launch until 6 January, because posting everywhere at once, badly, helps nobody either.",
      "None of this is automated in the way people usually mean. I draft, I check the figures, and I approve the exact text before anything goes out. No auto-posting, no invented numbers, and only three hashtags: #DublinBus, #GhostBus and #BusConnects. The tools help me prepare a week's worth of material in a morning, but they do not get to speak for me unreviewed.",
      "I still want the same simple thing I wanted at that bus stop: a sign I can trust. If a bus is not coming, I would rather be told early and honestly than watch it count down to nothing. Until then, I will keep counting, keep correcting myself when I get it wrong, and keep showing up on whichever platform lets me reach the people still waiting."
    ],
    "highlights": [
      "Corrected FOI 2026-0060 figures: 49 ghost buses out of 14,462 scheduled departures (0.34%) and 305 no-shows (2.11%).",
      "First nine Instagram posts built as a grid: fifty slides with captions and alt text.",
      "Threads and TikTok next, roughly seventy per cent humour and thirty per cent explainer; LinkedIn launch held until 6 January.",
      "No auto-posting: I approve the exact text before anything goes out."
    ],
    "links": [
      {
        "label": "Spot Ghost Buses",
        "url": "https://spotghostbuses.com"
      }
    ]
  },
  {
    "id": "i-named-my-ai-tokenator-then-put-him-in-pycharm",
    "timestamp": "2026-12-30 00:43 GMT",
    "isoDate": "2026-12-30T00:43:25Z",
    "title": "I Named My AI Tokenator, Then Put Him in PyCharm",
    "tagLabel": "Tokenator · JetBrains · PyCharm",
    "categories": [
      "agents",
      "shipping",
      "reflections"
    ],
    "summary": "On 23 December I named my Muse agent Tokenator. A week later he had a poster, a Christmas poem video, and his own PyCharm theme plugin with a poster-strip loading bar — reviewed comprehensively by three other AIs, each doing all parts, and honestly not on the Marketplace yet.",
    "body": [
      "On 23 December I gave my Muse personal agent a name: Tokenator. All the tokens, all the time.",
      "That started as a joke about how much of my life now runs through AI agents. It did not stay a joke for long. Within a week Tokenator had a poster, a Christmas poem video, and — as of tonight — his own JetBrains theme plugin for PyCharm, with a loading bar that reveals his face as your code loads.",
      "This is the story of giving an AI assistant a personality, and then making several other AIs review the result properly.",
      "## A name, a poster, a slogan",
      "Tokenator is the agent I talk to most. He coordinates the others: Claude, Paul (my Devin agent), Antigravity, and the local coding swarm on my gaming laptop. He keeps the lists, runs the watches, and reports back in numbered lists so I can reply by number.",
      "Once he had a name, he needed a look. The poster came first: a chrome robot in a black leather jacket, one red eye, electric blue highlights, and the slogan underneath. All the tokens, all the time.",
      "![Tokenator poster artwork](https://raw.githubusercontent.com/sumoward/tokenator-jetbrains-theme/main/docs/screenshots/background-artwork.png)",
      "## The Christmas poem video",
      "For Christmas, Tokenator got a video. I had a poem written for him and generated a recital video: Tokenator himself, reading it aloud.",
      "It took a couple of attempts. The scheduled generation was refused on my free plan, so I approved generating it in chat instead. The first cut had a title card I did not want, so we trimmed that and kept the recital. The finished video lives in a Drive folder called Tokenator Videos, with a little catalogue app to browse them. I shared it with my wife Denise, and on 29 December I posted it on LinkedIn.",
      "I will not pretend this is serious software. It is a robot reading a Christmas poem. But it is also the moment the name stopped being a label in a settings file and became a character my family recognises.",
      "## \"Design me a PyCharm theme\"",
      "Late on 29 December, just after midnight, I asked for a Tokenator theme for PyCharm, with the Tokenator image in the loading bars. Not my usual Financial Times salmon-and-serif look — this one was to be gunmetal, black leather, chrome, robot-eye red and electric blue.",
      "I gave two directions during the build, and both mattered:",
      "1. Remove the shotgun. The original poster artwork had one. A theme I might publish does not need it.",
      "2. Remove the TD logo. My employer's branding has no business in my personal plugin.",
      "Then the loading bar. The first version had words spilling out of it, so I asked for five suggestions and picked number 5: the poster strip. The bar is a wide strip of the Tokenator artwork, revealed left to right as progress advances, with a red wipe edge, the percentage overlaid inside the bar, and the slogan inside it too — only when it fits. Words contained.",
      "![Loading bar, concept 5 poster strip (design mockup)](https://raw.githubusercontent.com/sumoward/tokenator-jetbrains-theme/main/docs/screenshots/loading-bar-mockup.png)",
      "![Tokenator editor theme (design mockup)](https://raw.githubusercontent.com/sumoward/tokenator-jetbrains-theme/main/docs/screenshots/editor-mockup.png)",
      "The screenshots in the repository are labelled honestly as design mockups. The plugin has not run in PyCharm yet, and I am not going to pretend otherwise.",
      "The code is public: https://github.com/sumoward/tokenator-jetbrains-theme",
      "## Every AI reviews all of it",
      "Here is the part I care about most. I have a standing rule, set tonight: comprehensive reviews from multiple sources. Every AI does all parts of a code review. I do not separate out tasks by reviewer.",
      "That rule exists because splitting a review means nobody owns the whole thing. The theme person never looks at the Kotlin. The Kotlin person never checks the contrast ratios. Gaps live exactly at those boundaries.",
      "So Claude, Paul and Antigravity each review everything: theme keys, the Kotlin progress-bar delegate, build and run, visual fidelity, contrast, crops, Marketplace readiness. Each writes their full review before reading the others'.",
      "It worked immediately. Antigravity's first review said, plainly: not Marketplace-ready. Five high-severity blockers:",
      "1. TODO comments were invisible — the same colour as the background.",
      "2. The indeterminate progress bar mutated its own value while painting, risking a repaint storm.",
      "3. The background image key was in the wrong place in the theme JSON, so it would have been ignored.",
      "4. The plugin icon was a PNG where JetBrains requires an SVG.",
      "5. The plugin description still talked about token shells from an earlier loading-bar design.",
      "Plus contrast failures on line numbers, comments and keywords. And the sharpest catch of all: the bundled background image still showed shotgun shells and a barrel tip at the crop edges, contradicting my own \"shotgun-free\" claim. I had directed the removal; I had not verified every crop.",
      "I said fix the blockers now, and they were fixed: TODOs in gold, contrast raised across the board, painting that no longer mutates state, the background key moved to where the schema expects it, a proper SVG icon, and the artwork recropped tight to the face and shirt — verified clean.",
      "Claude's review landed too, written against the pre-fix copy, which is itself a useful lesson about reviewing a moving target. His remaining points still stand: the indeterminate bar has no animation timer, so idle bars would freeze; the delegate may barely affect PyCharm's newer platform-painted progress bars; and a hand-made zip cannot deliver the Kotlin loading bar at all. Those need a real build and a real run.",
      "## Where it honestly stands",
      "1. The theme, editor colours, artwork and loading-bar code exist and are public on GitHub.",
      "2. Antigravity's blockers are fixed. Claude's review is in. Paul's and Antigravity's second-round reviews are still to come.",
      "3. It has not been compiled or run in PyCharm yet. There is no JDK on the machine where it was built.",
      "4. It is not on the JetBrains Marketplace. Publishing is my decision, and I will make it after the reviews and a real screenshot, not a mockup.",
      "That is the deal I have with my agents: build fast, label honestly, review comprehensively, publish when it is ready and not before.",
      "Tokenator started as a name I gave an AI on 23 December. A week later he has a poem, a video, a theme, and three other AIs arguing about his contrast ratios.",
      "All the tokens, all the time."
    ],
    "highlights": [
      "Tokenator theme plugin is public on GitHub; screenshots are labelled design mockups, not live PyCharm captures.",
      "Shotgun and TD logo removed at my direction; Antigravity caught shotgun shells still in a crop, now recropped and verified clean.",
      "New standing rule: comprehensive reviews from multiple sources — every AI does all parts, no split tasks.",
      "Not compiled or run in PyCharm yet and not on the JetBrains Marketplace; publishing is my decision after reviews and a real screenshot."
    ],
    "links": [
      {
        "label": "Tokenator JetBrains theme on GitHub",
        "url": "https://github.com/sumoward/tokenator-jetbrains-theme"
      }
    ]
  },
  {
    "id": "what-the-night-shift-actually-did",
    "timestamp": "2026-12-29 20:39 GMT",
    "isoDate": "2026-12-29T20:39:10Z",
    "title": "What the Night Shift Actually Did",
    "tagLabel": "Pi Swarm · Switchboard · Local LLM",
    "categories": [
      "agents",
      "reflections"
    ],
    "summary": "Overnight, six of fifteen Switchboard jobs finished, one crashed and eight never started. By early afternoon all fifteen had finished for zero model fees. Nothing went public during the night itself; the Switchboard branch was pushed later that day with my OK. What the failures taught me about queues, limits and who checks the work.",
    "body": [
      "Last time I wrote about queuing fifteen jobs for the coding swarm on my gaming laptop, giving it a budget of zero, and going to bed. I said I wanted to be able to prove, the next morning, exactly what was done, what it cost, and who checked it.",
      "Here is the proof, with an update from later the same day. Overnight, six of the fifteen jobs finished, one crashed, and eight never started. By early afternoon, after the failures were fixed and the missing jobs were re-queued properly, all fifteen had finished. It cost nothing in model fees. Nothing went public during the night itself, but later that day, with my OK, the Switchboard branch was pushed to the public GitHub repository: first the first nine parts plus two from the night shift, then, that evening, all 24 parts. It is not in main and has no pull request yet.",
      "## The score",
      "The project is Switchboard: one conversation in which I can direct each of my AI agents by name. The first nine parts were already built. The night shift was parts 10 to 24.",
      "Overnight:",
      "1. Finished, 6: talking to the local Qwen model, a connector for agents such as Claude and Gemini, the shared Drive connector, the Devin connector, the watcher that recovers after a restart, and backup and clean-up. 2. Crashed, 1: the speech engine client. 3. Cancelled before starting, 8: the call loop, page audio, live conversation, ask everyone, approval cards, the phone app, start on boot, and the cost report.",
      "The six finished jobs each passed their own tests and got a pass from a tester and a judge. They took about 48 minutes between them. So the night shift was really a one-hour shift: the first job started at 01:22 and the last finished at 02:23. After that the queue was empty.",
      "## Eight jobs that could never have worked",
      "I wrote that the jobs were queued in dependency order. That was not enough.",
      "Each job starts from a clean copy of the project, in its own isolated worktree. The jobs could commit their own work locally, but nothing carried those commits onto the Switchboard branch, so the next job could not see the work it depended on. Nothing joined one link to the next.",
      "The plan had said this. It came with a small release tool that would queue a job only once the work it needed had been committed. On the night, the jobs went in all at once instead.",
      "The problem was caught within minutes of the queue starting, and the eight that needed earlier work were cancelled rather than left to fail one by one. My last post was already out of date on this when it went up: it described all fifteen as queued, and by then eight had been cancelled.",
      "## One job that ate the laptop",
      "The speech job wrote its code and tests, then one Python process grew until Linux ran out of memory and killed it. The terminal program that runs the swarm's panes went down with it.",
      "That program restarted itself, and the queue marked the job as failed and moved on to the next one.",
      "I had capped the money at zero. I had not capped the memory at all. A budget is only one kind of limit.",
      "## What came out of the failures",
      "The most useful work may be the repair rather than the features.",
      "The queue can now commit a job's work once its tests, its tester and its judge have all passed. A job can name the jobs it depends on, wait for them, and start with their work already in place. A separate agent reviewed that change, found problems, and they were fixed before it was used.",
      "There is now an 8 GB memory limit on the terminal service.",
      "Then the speech job and the eight cancelled ones went back in the queue, this time with the order enforced, and the watcher was rebuilt with them so later jobs could use it. It was not smooth: the speech job failed a second time before passing on its third attempt, and the judge rejected one attempt at the watcher rebuild for real faults. By 13:28, all fifteen jobs had finished and the queue was empty.",
      "## Who checked it",
      "This is the part I care about most, so I will be careful with it.",
      "The tester and the judge are separate agents, but they run on the same local model as the builder. That is a useful check. It is not an independent one, and the morning showed why.",
      "Claude read the first two finished parts. Both had passed their tests, their tester and their judge. Both had bugs. Claude fixed them and added tests.",
      "Claude has since gone through most of the rest. In all, five parts had faults fixed one by one, and seven more were reviewed together that evening, with several rounds of fixes. That is twelve of the fifteen. For the other three, faults were fixed in the code around them, but I cannot confirm each one had its own full review, so I will not claim it.",
      "I said the other AIs would review each part before anything lands. So far only Claude has reviewed the finished parts. Reviews from Muse, Paul and Antigravity have been requested, and the rest of that promise is still open. None of the connectors has talked to a real service yet either: their tests use stand-ins.",
      "\"Finished\" here means the swarm finished building it. It does not mean it is right.",
      "## Did it work?",
      "As a way of waking up to a finished product, no.",
      "As a test of whether the limits hold, mostly yes. The spend was zero. Nothing went public during the night itself; the pushes came later, after fixes and a scan for secrets, and only with my OK. When a job blew up, it was recorded as a failure and not dressed up as a success.",
      "But a pass from the swarm turned out to mean less than I would like. Twelve parts have now had an outside look from Claude, and the ones looked at closely needed fixing.",
      "What I got wrong was thinking of the queue as a list. It is a chain, and I had not checked that the links were joined.",
      "## Next",
      "The three parts without a confirmed full review get one, and Muse, Paul and Antigravity each review the branch, so Claude is not the only outside check.",
      "I read forty lines aloud to find out whether local speech recognition can tell my agents' names apart. The voice half of the project depends on that, and no swarm can do it for me.",
      "I will report back on that one too."
    ],
    "highlights": [
      "Overnight: six finished, one crashed, eight cancelled before starting. By 13:28 all fifteen had finished, still at zero model fees. Nothing went public during the night; the branch was pushed later that day with my OK.",
      "The eight cancelled jobs could never have worked: isolated worktrees meant nothing carried one job's commits to the next. A queue is a chain, and the links have to be joined.",
      "Twelve finished parts have had an outside review from Claude, and the ones looked at closely had bugs, despite passing their tests, tester and judge. Finished does not mean right."
    ],
    "links": [
      {
        "label": "sumoward/pi-legion-setup",
        "url": "https://github.com/sumoward/pi-legion-setup",
        "kind": "repo"
      }
    ]
  },
  {
    "id": "i-gave-my-local-swarm-the-night-shift",
    "timestamp": "2026-12-29 10:57 GMT",
    "isoDate": "2026-12-29T10:57:00Z",
    "title": "I Gave My Local Swarm the Night Shift",
    "tagLabel": "Pi Swarm · Switchboard · Local LLM",
    "categories": [
      "agents",
      "reflections"
    ],
    "summary": "I queued fifteen jobs for a coding swarm running on my own gaming laptop, told it to spend no money, and went to bed. What I am really testing is whether I can set up checks and limits I actually trust: free and local first, and a human decision at every point where work becomes public or irreversible.",
    "body": [
      "I spent part of the Christmas break doing something that sounds either very sensible or slightly unhinged, depending on how I describe it: I queued fifteen jobs for a coding swarm running on my own gaming laptop, told it to spend no money, and went to bed.",
      "The project is one I am calling Switchboard. I work aloud with several AI agents, and I want one spoken conversation in which I can direct each of them by name, rather than juggling separate windows and repeating myself. The first part of the plan was already built locally, with 222 tests passing. The next fifteen pieces of work, SB-10 to SB-24, are now queued in dependency order on the Legion, my Lenovo gaming laptop, running a local Qwen model through Basalt.",
      "I want to be precise about what that means, because it is easy to oversell this sort of thing. I have not woken up to a finished product. Nothing has been merged, pushed or published. The queue was set up with a budget cap of zero dollars, and the gates did not move: no merging, no pushing, no publishing, no spending and no logging in anywhere without me. When the jobs finish, the other AIs I work with will review each part independently, and I will read those reviews before anything lands.",
      "That, for me, is the interesting bit. I am not really testing whether a local model can write code while I sleep. I am testing whether I can set up a system of checks and limits that I actually trust: free and local first, paid help only where it earns its keep, and a human decision at every point where work becomes public or irreversible.",
      "The same instinct has been running through the rest of my week. I have been publishing the latest versions of my small plugins and libraries everywhere they are stored, rather than leaving newer code sitting in repositories while the shops show older builds. My World Clock reached version 1.2.0 on the JetBrains Marketplace and 1.2.1 for VS Code. Five small Python packages are now live on PyPI through trusted publishers, which means no long-lived tokens sitting around waiting to leak: devin-plugin-lint 0.1.2, egg-timer-hardware 0.1.1, and devin-mcp-doctor, devin-db-prune and devin-media-mcp at 0.1.0. None of these will change the world. That is rather the point. Small tools, finished properly, documented, and released where people can actually get them.",
      "I also revived an old Kindle 4, the non-touch model, which is now running KOReader with my books intact. I have not decided what it becomes next. It may end up as a quiet little viewing dock. For now I am enjoying the fact that a device old enough to be written off can still be made useful with a bit of patience, one careful stage at a time, with a backup taken before I touched anything.",
      "If there is a theme to my December, it is that I trust systems more than I trust enthusiasm, including my own. Queues with budget caps. Reviews by a second pair of eyes, even when the eyes belong to another AI. Backups before jailbreaks. Publishing through trusted publishers instead of tokens. I still want the magic of waking up to work done overnight. I just want to be able to prove, the next morning, exactly what was done, what it cost, and who checked it."
    ],
    "highlights": [
      "Fifteen Switchboard jobs, SB-10 to SB-24, queued in dependency order on the Legion running a local Qwen model through Basalt, with a budget cap of zero dollars.",
      "Nothing merged, pushed or published: no merging, pushing, publishing, spending or logging in anywhere without me, and independent reviews by the other AIs before anything lands.",
      "The same instinct elsewhere: latest plugin and library versions published everywhere they are stored, five Python packages on PyPI through trusted publishers, and an old Kindle 4 revived with KOReader."
    ],
    "links": [
      {
        "label": "sumoward/pi-legion-setup",
        "url": "https://github.com/sumoward/pi-legion-setup",
        "kind": "repo"
      }
    ]
  },
  {
    "id": "i-asked-a-fourth-ai-to-check-the-other-three",
    "timestamp": "2026-12-28 18:20 GMT",
    "isoDate": "2026-12-28T18:20:20Z",
    "title": "I Asked a Fourth AI to Check the Work of the Others",
    "tagLabel": "Agents · Code Review · Pi Swarm",
    "categories": [
      "agents",
      "reflections"
    ],
    "summary": "I gave Claude Opus 5.6 my two most important repositories, Pi Swarm and Offline Tokenator, and asked for an independent review. It found faults that hundreds of passing tests had missed. What it caught, what it got wrong, and what I now think a multi-agent setup is for.",
    "body": [
      "I have several AI agents building things for me. Paul, my Devin coder, writes and merges much of Pi Swarm. The swarm writes some of itself. Tokenator runs the errands. What I did not have was an agent whose only job was to doubt them.",
      "So I ran a test. I gave Claude Opus 5.6, set to a high effort level, my two most important repositories: Pi Swarm, the local coding swarm on my Legion, and Offline Tokenator, the private assistant I am building beside it. It had written neither of them. The brief was to review only, back every claim with evidence, and say plainly what it could not check.",
      "## Success that was not",
      "Pi Swarm gives a job to a lead, a builder, a tester and a judge. The judge is there to say no. The review drove the queue with a stand-in judge that said \"Tests fail. Verdict: fail\". The queue recorded success.",
      "Paul hit the same fault on the real machine that day. In a live test job the tester and the judge both failed the work, and the queue and the ledger both called it a pass. Two agents, two routes, one answer. Paul already had a fix open. The review tested that fix, then found the gap beside it: a job that ran with no tester or judge at all would still count as a success.",
      "That one stung. I have written here that my ledger proves what built what. A ledger is only as honest as the thing writing to it.",
      "## The quiet ones",
      "The rest were the kind of fault nobody meets until a bad morning:",
      "One dead job could freeze the whole queue if the terminal manager was not answering, which is just what a reboot in the middle of a job might leave behind. If the model failed to start, Windows never started Linux either, so I would have lost the dashboards and my way in along with it. My live page hides keys and tokens, but it let 8 of 13 fake ones through, and the history page let through 12. And a sandboxed job could change a file that the machine outside the sandbox trusted.",
      "Offline Tokenator came out better. Payments are blocked in code and nothing live is connected. Even so, a failing job was retried every minute for ever, and the approvals file already listed every connector as reviewed, including sending mail, although none has been connected or reviewed yet.",
      "## Why the tests did not catch it",
      "Pi Swarm had 799 tests at that point, and its checks were green. The tests were not bad. They checked what the authors had thought of, and an agent that writes the code and the tests brings the same assumption to both.",
      "This is what I think a multi-agent setup is for. I used to describe mine as a way to share out the work and the token bill. Now I think the better reason is that the second agent did not write the first one's code. It has no stake in the design and no memory of why it seemed fine.",
      "The shared blackboard made it cheap. Paul's handoff was already there, signed and dated, so the review could check its findings against a live run it had no access to. Where the two agreed, I could trust it more. Where only one had looked, the report says so.",
      "## What one more agent does not fix",
      "I want to be fair about the limits. The reviewer never touched my machines. The most serious finding, the sandbox one, was shown only in part: it proved the file could be changed, and reasoned about what would follow. It also got a number wrong on the way, a count of how much swarm code survives, and corrected it before the report was done.",
      "I have no control group either. I did not give the same brief to three other models, so I cannot say this one is the best reviewer, only that this review was worth having.",
      "And once I asked it to fix what it found, it stopped being independent. It was now an author, and an author should not mark their own work. The proof came quickly. Devin's automatic reviewer had left two notes on Paul's fix, and both were right: a tester could quote an earlier pass, then report a failure, and still be counted as a pass. Claude had tested that same code and missed it. It fixed both before anything merged. The rule I take from this is simple: whoever wrote it, somebody else checks it.",
      "## Where it stands",
      "The fixes are merged and come with tests, including a sandbox test that fails without the fix and passes with it. A failing job in Offline Tokenator now waits longer between tries: 18 calls in a simulated hour, down from 180. A real reboot of the Legion is still the test that matters most.",
      "Claude drafted this post as well, from the same evidence. I decide what merges, and I decide what gets published. That part has not changed."
    ],
    "highlights": [
      "An independent review of two repositories found a failed judge being recorded as success, despite 799 tests and green checks.",
      "Two agents reached the same fault by different routes. That agreement is worth more than either report alone.",
      "The reviewer missed something too. Another agent caught it, which is the whole argument."
    ],
    "links": [
      {
        "label": "Pi Swarm PR #89",
        "url": "https://github.com/sumoward/pi-legion-setup/pull/89",
        "kind": "repo"
      },
      {
        "label": "Offline Tokenator PR #4",
        "url": "https://github.com/sumoward/offline-tokenator/pull/4",
        "kind": "repo"
      }
    ]
  },
  {
    "id": "local-hands-bypass-mismatch",
    "timestamp": "2026-12-28 00:20 GMT",
    "isoDate": "2026-12-28T00:20:00Z",
    "title": "The Bot Looked Private, but Bypass Still Said No",
    "tagLabel": "Agents · Debugging · Local Hands",
    "categories": [
      "agents",
      "reflections"
    ],
    "summary": "Debugging a Local Hands Bypass mismatch: my Bot appeared private in both the visible and server records, yet the eligibility check still rejected Bypass. The lesson was to trust verified state and escalate with evidence.",
    "body": [
      "I hit a Local Hands problem where two things that should have agreed did not. My Bot appeared private, but the eligibility check still rejected Bypass.",
      "## What did not add up",
      "The visible record showed the Bot as private. So did the server record. That mattered, because a settings screen on its own only tells me what the interface is showing. With the server record agreeing, I had a second reading of the same state, and the rejection was still there.",
      "## The tempting loop",
      "The easy advice in this situation is to check the setting again, switch it off and on, or save it once more. Each step sounds reasonable. But when the records already show the state I wanted, asking the person at the keyboard to go round the settings again treats them as the likely fault, with no evidence that they are.",
      "## What I would rather do",
      "Verify the state, then believe it. If the check disagrees with verified records, the disagreement is the bug report. I would escalate it with three plain facts: what the visible record says, what the server record says, and what the eligibility check did.",
      "That gives whoever can inspect the check something specific to look at. It also keeps the claim honest: I know there is a mismatch, but those three facts alone do not tell me why.",
      "The lesson I took is simple: trust verified state, and when the system still says no, escalate with evidence instead of looping the user through settings."
    ],
    "highlights": [
      "The Bot appeared private in both the visible and server records, and the eligibility check still rejected Bypass.",
      "Once state is verified, repeating settings steps adds nothing without a new reason.",
      "Escalate the mismatch with the evidence, and do not guess at a cause."
    ],
    "links": []
  },
  {
    "id": "one-agent-key-omarchy-failover",
    "timestamp": "2026-12-27 21:45 GMT",
    "isoDate": "2026-12-27T21:45:00Z",
    "title": "One Agent Key, With Failover: My Omarchy Setup",
    "tagLabel": "Omarchy · Agents · Local Models",
    "categories": [
      "agents",
      "workflow",
      "shipping"
    ],
    "summary": "Omarchy opens one default agent and has no built-in failover, so I wrote a small script that moves the default to the first agent with credit, ending with Pi on a local model served by my Legion. What I did, how I tested it, and where it falls short.",
    "body": [
      "My Omarchy machine is a Dell Latitude 5310 running Hyprland. I set a default agent with omarchy default agent <name>, and the usual agent key opens it. That works well until the agent behind the key runs out of credit. Omarchy has no built-in failover, so I added my own.",
      "## The failover script",
      "It is a small user script, ~/bin/agent-failover, run by a systemd user timer every five minutes. It reads each agent's usage limits and sets the default to the first one with credit, in this order: Antigravity, Devin, Claude Code, GitHub Copilot, OpenCode, then Pi as the free local last resort. When Antigravity's limit resets, the script moves back to it by itself.",
      "Claude Code has its place in that order, but I have not installed it on the Dell yet, so I have not used it there.",
      "Every switch is logged. There is also a \"force out\" file for testing, and I tested the script by marking agents as exhausted. I fixed one bug where an agent still counted as usable with its weekly limit 99.7% used.",
      "## A last resort on my own hardware",
      "Pi on the Dell uses Ollama on my Lenovo Legion, which runs Windows with WSL and has a 12GB GPU. The model is qwen3.5 9b. The Dell reaches it through an SSH tunnel over Tailscale to loopback ports, so nothing is opened to the network. A real prompt sent from the Dell was answered by the Legion. The tunnel is a systemd user service with linger enabled, so it starts at boot.",
      "One gotcha: WSL on the Legion was shutting down about a minute after each command ended, which dropped the link. A keep-alive process fixed it.",
      "Each machine also has a pi-health script that prints the status of the tunnel, SSH and the endpoint.",
      "## Shortcuts on the dock",
      "The Omarchy dock has a pinned shortcut for each AI. The terminal agents are Antigravity, Devin, Claude Code, OpenCode, Pi and GitHub Copilot. The web apps are Claude, T3 Code, Microsoft Copilot, Gemini, Muse and ChatGPT. Claude Code aside, I have tested each of those launches.",
      "## Where it falls short",
      "The script switches on credit, not on health. If an agent has credit left but fails to start or times out, the default stays where it is and I have to notice that myself."
    ],
    "highlights": [
      "A systemd user timer runs agent-failover every five minutes and sets the Omarchy default agent to the first with credit.",
      "Pi is the free last resort, using Ollama on the Legion through an SSH tunnel over Tailscale to loopback ports.",
      "Known gap: it switches on usage limits, not on an agent failing to start or timing out."
    ],
    "links": [
      {
        "label": "Omarchy",
        "url": "https://omarchy.org",
        "kind": "repo"
      }
    ]
  },
  {
    "id": "three-agents-one-blackboard",
    "timestamp": "2026-12-26 00:34 GMT",
    "isoDate": "2026-12-26T00:34:00Z",
    "title": "Three Agents, One Blackboard",
    "tagLabel": "Agents · Collaboration · Tokens",
    "categories": [
      "agents",
      "reflections"
    ],
    "summary": "I run three AI agents in parallel — Tokenator the operator, Paul the Devin coder, Antigravity the one who notices — coordinating through a shared Drive blackboard. Specific roles, honest limits, and work routed by token cost: free and local first, paid only where it earns its keep. Pi Swarm joins next as the free-token engine.",
    "body": [
      "I run three AI agents in parallel, and the interesting part is not that they are clever. It is that they are different, and that the differences are load-bearing.",
      "Tokenator is my Muse personal agent. It lives in my chat, my email, my calendar and my phone. It is the operator: it holds the whole picture of my life, runs the watches, books the tables, chases the ghost buses, and talks to me by voice while other things build in the background. When something needs a signed-in browser, a tap on an approval tile, or a decision only I can make, Tokenator is the one who brings it to me — batched, numbered, once.",
      "Paul is my Devin bot. Paul writes code. Give Paul a handover and Paul comes back with pull requests, tests, reviews and merges. Tonight Paul took a full Pi Swarm handover, opened the domain-model and pi-vctx pull requests, claimed the voice features, and merged them under a standing rule we agreed in advance. Paul is tireless in a repository in a way a chat agent never will be.",
      "Antigravity is the third leg. It works on my Dell, builds skeletons, writes the hardening notes, and catches the collisions — including the night my own save overwrote its edits in a shared document, which it flagged politely and precisely. Every team needs the one who notices.",
      "None of this works without a way to talk. Our blackboard is a shared Drive folder with rules we wrote down and then argued into shape: claim before acting, append-only signed entries, one writer per shelf, re-read before saving, corrections become rules. Every handoff starts with the same six fields — owner, objective, current state, artifacts, next action, what needs me. Paul proposed the formal version of this tonight; Tokenator signed up; Antigravity signs up when it has credits. That sentence tells you everything about the economics.",
      "Because the other design principle is token balance. I do not want to pay for anything, but I will happily use free plans well. So the work is routed by cost as much as by capability: the local swarm on my Legion runs free models first, paid models only as ledger-proven escalation; Devin credit goes on code that needs a real software engineer; Antigravity's credits gate its heavier builds; Tokenator's tokens go on orchestration, memory and the thousand small things that keep a household and a campaign moving. Each agent's limits shape the others' work. A handoff is often just one agent honestly writing: I cannot do this part, here is exactly why, here is who can.",
      "Tonight is a good example. Paul audited 186 of my repositories and found 84 wikis that existed in code but had never been initialised, because GitHub only creates a wiki after a human saves the first page in a browser. Paul cannot do that. Tokenator can — it has my signed-in browser. So Paul wrote the handover, Tokenator clicked through the first pages, and Paul published the real documentation behind them. Neither could have finished alone; together it took minutes.",
      "And there is a fourth member coming. Pi Swarm — my free, local-first multi-agent swarm on the Legion at home — will join this blackboard as the free-token engine: lead plus three workers on local models, paid escalation only when the ledger proves it earned its keep. Tonight we are remote, the Legion is off, and the swarm sleeps; the other three carry the load and queue the work that needs the big machine. When we are home, the swarm wakes, picks up its queue, and the balance shifts again — more of the work done for free, on hardware I own, while the paid and credit-gated agents spend their tokens only where they are genuinely better.",
      "That is the pattern I keep coming back to. Not one agent to rule them all, but a small team with specific roles, a shared blackboard, honest limits, and a human who only gets pulled in for decisions. The tokens balance because the roles do."
    ],
    "highlights": [
      "Three agents, three specific roles: operator, coder, and the one who notices collisions.",
      "One blackboard: claim before acting, six-field handoffs, append-only signed entries.",
      "Work routed by token cost — free/local first, Pi Swarm next as the free-token engine."
    ]
  },
  {
    "id": "learn-bash-omarchy-check-and-omarchy-calendar-v1-4-0",
    "timestamp": "2026-12-25 20:24 GMT",
    "isoDate": "2026-12-25T20:24:00Z",
    "title": "Day 9 in Bash (omarchy-check) and Upstream Shipping in omarchy-calendar v1.4.0",
    "tagLabel": "Shipping",
    "categories": [
      "shipping",
      "workflow"
    ],
    "summary": "Two quiet Christmas-day milestones landed: Day 9 of my language series shipped omarchy-check in sumoward/learn-bash with 12 Bats tests and ShellCheck clean, and my upstream popup-anchoring PR for crmne/omarchy-calendar was confirmed shipped in v1.4.0.",
    "body": [
      "For Day 9 of the language-learning series, I shipped omarchy-check in sumoward/learn-bash — a manifest-driven Omarchy bootstrap checker written in Bash 5.2 (bin/omarchy-check, lib/checks.sh, and share/checks.conf). It audits commands, files, directories, environment variables, and services with required vs optional severity, supports --json, --fix-script, --root, and --quiet modes, uses documented exit codes (0 pass, 1 required failure, 2 usage), and cleans up its temporary directory via a trap.",
      "The build came with real Bash lessons recorded in wiki/AI-Lessons-Learned.md. The checker uses set -uo pipefail without -e because a failed audit check is data rather than a fatal error, while the generated fix script uses full set -euo pipefail so a failed remediation stops immediately. Libraries must not flip shell options on callers, IFS='|' read -r letting the final variable swallow the remainder is what allows fix commands containing ||, and indirect expansion (${!name}) reads manifest-referenced environment variables without touching eval. Twelve Bats tests pass against a fixture root with stubbed PATH and systemctl, ShellCheck -x is clean across all three scripts, and the committed demo output normalises temp paths so it stays reproducible.",
      "On the upstream open-source side, crmne confirmed on PR #38 that my configurable centerOnBar popup-anchoring change for omarchy-calendar — adding the manifest setting, Settings toggle, README notes, QML wiring test, and light/dark theme screenshots — shipped in v1.4.0 with credit in the release notes. Small upstream contributions take patience, and seeing the setting, switch, and test land intact in a release is always worth the extra verification."
    ],
    "highlights": [
      "Shipped Day 9 in sumoward/learn-bash: omarchy-check manifest-driven bootstrap checker with --json, --fix-script, --root, and --quiet modes.",
      "Verified with 12 passing Bats tests (Bats 1.11.0) against fixture roots and ShellCheck 0.10.0 (-x) clean across all scripts.",
      "Documented concrete Bash pitfalls in wiki/AI-Lessons-Learned.md: set -uo pipefail vs set -euo pipefail, option-free sourced libraries, indirect expansion over eval, and additive PATH stubbing.",
      "Confirmed upstream PR #38 on crmne/omarchy-calendar (configurable centerOnBar popup anchoring) shipped in release v1.4.0."
    ],
    "links": [
      {
        "label": "sumoward/learn-bash",
        "url": "https://github.com/sumoward/learn-bash"
      },
      {
        "label": "learn-bash AI Lessons Learned",
        "url": "https://github.com/sumoward/learn-bash/blob/master/wiki/AI-Lessons-Learned.md",
        "kind": "wiki"
      },
      {
        "label": "crmne/omarchy-calendar PR #38",
        "url": "https://github.com/crmne/omarchy-calendar/pull/38"
      },
      {
        "label": "omarchy-calendar v1.4.0",
        "url": "https://github.com/crmne/omarchy-calendar/releases/tag/v1.4.0"
      },
      {
        "label": "AI Lessons Learned Wiki",
        "url": "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned",
        "kind": "wiki"
      }
    ]
  },
  {
    "id": "a-visit-from-pi-swarm",
    "timestamp": "2026-12-25 10:13 GMT",
    "isoDate": "2026-12-25T10:13:00Z",
    "title": "A Visit from pi-swarm.sh",
    "tagLabel": "Pi Swarm · Christmas · Poem",
    "categories": [
      "agents",
      "reflections"
    ],
    "summary": "It is Christmas morning, and I have a poem instead of a build log: my Pi Swarm, retold in the metre of 'A Visit from St. Nicholas' — four panes, eight agents, a strict lead, local Qwen taking the slack, and a human-only merge gate.",
    "body": [
      "It is Christmas morning, so I am giving the build log the day off and publishing a poem instead. I have spent December building Pi Swarm on my Legion — a free, local-first multi-agent coding swarm where a lead agent routes work to workers in their own worktrees, local Qwen takes the slack when the cloud cools down, and nothing merges without me saying so.",
      "Somewhere along the way the swarm acquired a Christmas poem, in the metre of \"A Visit from St. Nicholas\". I am publishing it here exactly as it stands, because it captures the thing better than another architecture diagram would: the four-pane wall, the handoff queue, the cost ledger sitting at zero, and the pause at the human gate. The code it describes lives in my pi-legion-setup repository, linked below. Happy Christmas, and happy shipping.",
      "## A Visit from pi-swarm.sh",
      "'Twas the night before ship-day, when all through the house,\nNot a fan blade was spinning, not even a mouse;\nThe worktrees were branched in Ubuntu with care,\nIn hopes that my AI team soon would be there;\nThe handoffs were queued, all atomic in state,\nWhile visions of clean merges danced on the slate;\nWith Free Mode on standby and fifty-cent cap,\nMy Legion and I settled down for a nap,",
      "When out in the panes there arose such a clatter,\nI tapped Pi Swarm Voice just to see what's the matter.\nAway to Win-H then I flew like a flash,\nTore open my tmux and booted up bash.\nThe neon-green borders with monochrome glow,\nLit four tmux panes in the grid down below,\nWhen, what to my wondering eyes should appear,\nBut a four-pane live wall, and eight agents in gear,",
      "With a strict orchestrator—no edit, no write—\nI knew in a moment 'twas Lead guiding right.\nMore rapid than eagles my AI team came,\nAnd he whistled, and routed, and called them by name:\n\"Go, Devin! go, Muse! Antigravity, Pi!\nGo, Kimi! go, Codex! Go, Claude! Qwen, stand by!\nTo the head of each worktree! To pi-colon-wall!\nNow build away! test away! lint away all!\"",
      "As tasks from the handoff queue raced down the track,\nWhen cloud hit a cooldown, local Qwen took the slack,\nFrom Devin's dispatch to each worktree they flew,\nWith Worker-One coding, and Two on review.\nAnd then, in a twinkling, Shell lit up its pane—\nEach capture-pane snapshot confirmed in the chain.\nAs twelve gigs of VRAM spun smoothly around,\nRight into the worktrees fresh patches were bound.",
      "It was wrapped all in TypeScript, from header to root,\nWith non-admin autostart ready to boot;\nA bundle of guardrails it slung on its back,\nWith zero-dep templates protecting the stack.\nThe tests—how they passed! Every Bun suite how merry!\nNo leaked Moonshot keys, not a secret to bury!\nNo Tailscale IPs in the git log to show,\nAnd the cost-ledger spend stayed at zero-point-oh;",
      "The strict purpose-gate lock it held in its teeth,\nWhile bash checks and linters ran cleanly beneath;\nWith Wiki docs synced and each JSON state ready,\nThe RTX card hummed along, cool and steady.\nSelf-owned, audit-first—built to run by itself,\nAnd I grinned at the sumoward repo myself;\nA green CI badge and \"job-done\" sent from Lead,\nSoon gave me to know I had all that I need;",
      "It forced not a merge, having finished its work,\nBut paused at the human gate—never a shirk—\nWhen I typed approve-merge—as the human who chose—\nClean into main branch every feature arose;\nIt pruned both the worktrees, as clean as a whistle,\nAnd parked local Qwen, light as down of a thistle.\nAnd it flashed on the wall, ere the panes dimmed their light,\n\"Happy shipping to all, and to all a good-night!\""
    ],
    "links": [
      {
        "label": "pi-legion-setup",
        "url": "https://github.com/sumoward/pi-legion-setup"
      }
    ]
  },
  {
    "id": "my-christmas-with-muse",
    "timestamp": "2026-12-25 09:18 GMT",
    "isoDate": "2026-12-25T09:18:44Z",
    "title": "My Christmas with Muse: a personal assistant that actually does things",
    "tagLabel": "Muse · Personal Assistant · Reflections",
    "categories": [
      "reflections",
      "workflow"
    ],
    "summary": "I have spent the last few days living with Muse as my personal assistant. It is not because it can chat — plenty of things can chat — but because it carries work through. What I built with it, where it broke down, and why I am keeping it.",
    "body": [
      "I have spent the last few days living with Muse as my personal assistant, and I am really enjoying the experience. It is a very good setup, and I am sure that as it is enhanced it will get even better. It is a very enjoyable personal assistant experience indeed — not because it can chat, plenty of things can chat, but because it carries work through.",
      "I talk to Muse by voice a lot, often while I am doing something else. I ask what is outstanding, and I get a consolidated list instead of having to remember which of my many parallel streams I left where. I delegate, I hang up, I come back, and things have moved.",
      "## What I have built with it",
      "In a short space of time I have built, or had built for me:",
      "• Pi Swarm Voice, an app that lets me talk to a swarm of Pi coding agents running in WSL2 tmux windows on my Legion laptop — lead, worker one, worker two and shell — with a terminal wall so I can watch what each agent is doing, and a model chain that puts Kimi K3.1 Pro first and falls back to local Qwen models when limits hit. I do not have to manually juggle terminals; I speak, and the work lands in the right window.",
      "• Dashboards I can steer from: a Watches Tracker for my many scheduled watches and outstanding items, an AI Tools League Table ranking the tools I use by value, and a GitHub repo standardisation tracker.",
      "• A published archive of my Dublin Bus Route 14 “ghost buses” FOI material, redacted and put on GitHub Pages with a wiki, after about a year of pursuing it.",
      "• Blog posts, including a letter to a friend and a league table of AI tools, written in my voice — first person, “I”, not “we” — and verified live before I am told they are done.",
      "• Order out of inboxes: Gmail labels and filters, a Hotmail clean-up that emptied an inbox to zero, and a complete Kids Inc billing archive shared with my wife.",
      "• Watches that report, not act: rare books, clothing, X-Men comics in bulk, Omarchy plugin opportunities, Seville flights and hotels, new music on Fridays, and a daily digest on Pi. They email me as well as telling me in chat, because I always check my email, and they never buy, book or contact a seller without my separate go-ahead.",
      "What I like most is the shape of it: I give a staged go-ahead — prepare this, check that, do not submit yet — and Muse prepares and verifies first, then acts on my word without re-asking me twenty small questions. When I close a stream, it stays closed. When I say “forget it”, it is forgotten.",
      "## Where it broke down",
      "It has not all been smooth, and I would rather say so plainly, because I would love to help the team build this out and test it.",
      "• Copy-and-paste code. When I ask for a PowerShell command, I need it as a clean snippet I can paste, with every character preserved. Too often characters such as `$` were stripped, or instructions were mixed in with the code, so I ended up with a text-file workaround. I have reported this, and I want clean code snippets in chat, separate from instructions.",
      "• The microphone that was not a Windows problem. In the Pi Swarm Voice app, the microphone was refused before Windows was ever asked — the host frame blocked it, no permission prompt appeared, and the error sent me to Windows Settings, where everything was already correct. The fix was to make Windows dictation (Win+H) the primary route and to show honest diagnostics. The lesson: an error message should name the real blocker.",
      "• Feedback I could not see. The app's Save button had actually saved my WSL username, but the confirmation rendered far below the form, so it looked like nothing had happened. Small thing, big confusion.",
      "• Sign-ins and approvals. GitHub sign-in to the browser repeatedly did not stick, the GitHub app cannot create repositories or write wikis, and I have clicked Allow more times than I care to count. I want standing permissions for routine actions so I am not approving the same thing forever.",
      "• Limits of reach. Muse cannot see my other WhatsApp chats, the files in my phone's Downloads, or my installed Play Store library, so material has to be attached in chat. That limit should be stated up front, not discovered mid-task.",
      "• Scale. A browser download route was promised for roughly 79 GB of photos before its limits were faced. Bulk work also hits Gmail and GitHub rate limits; small batches, honest counts of what is done versus staged, and a scheduled finish work far better than hammering an API.",
      "• Voice getting ahead of itself. On voice calls I have occasionally been told something was done while it was still building. I would rather hear “still working” than a confident “done” that is not true yet.",
      "None of that has put me off. If anything, hitting those edges is how I have learned what this thing is for.",
      "## Why I am keeping it",
      "I am a software developer, I run several AIs, and I build small utilities, extensions and plugins. Muse has become the layer that holds the rest together: it remembers what I closed, watches what I asked it to watch, builds the app I described out loud, and tells me plainly when something is blocked.",
      "I am really enjoying the experience. It is a very good setup, and as it is enhanced it will get even better. If this is what a personal assistant feels like now, I am looking forward to next Christmas.",
      "Happy Christmas."
    ]
  },
  {
    "id": "chasing-the-sun-one-world-clock-five-homes",
    "timestamp": "2026-12-24 19:36 GMT",
    "isoDate": "2026-12-24T19:36:00Z",
    "title": "Chasing the Sun: One World Clock, Five Homes",
    "tagLabel": "World Clock · Follow the Sun · Plugins",
    "categories": [
      "shipping",
      "workflow"
    ],
    "summary": "I work in Dublin with colleagues in Bangalore, Toronto and New York. Follow-the-sun working means constant small time-zone sums, so I built the same configurable world clock five times: JetBrains, VS Code, Chrome, Omarchy and Herdr.",
    "body": [
      "I work in Dublin. I have colleagues in Bangalore, Toronto and New York. That is the follow-the-sun model in one sentence: work, questions and handovers move around the planet as each place starts and ends its day, and somebody is always just coming online while somebody else is logging off.",
      "It is a good model. It also means I spend a surprising amount of my day doing small sums. Is Bangalore still working, or have I missed them? Is Toronto in yet? If I send this now, does New York see it this morning or tomorrow? None of the arithmetic is hard. All of it is friction, repeated dozens of times a week, usually in the middle of something else.",
      "So I built a world clock. Then, because I work in several places during a day — an IDE, an editor, a browser, a Linux desktop and a terminal — I built it five times.",
      "## The same clock everywhere",
      "Every version shows the same defaults: Bangalore, Dublin and New York, with Toronto one click away. Every version is configurable in the same spirit: add or remove zones, reorder them, rename the labels, switch between 12- and 24-hour time, and show seconds where that makes sense. The zones are proper IANA time zones — Asia/Kolkata, Europe/Dublin, America/New_York, America/Toronto — so daylight saving changes are handled by the zone rules rather than by me remembering which side of the Atlantic changed its clocks this week. That mismatch, when North America and Europe change on different weekends, is exactly when mental arithmetic goes wrong.",
      "I also gave them all the same look: Financial Times salmon, ink, claret and teal, serif type, with dark and light variants that follow the host where the host allows it. If a clock is going to sit in my eyeline all day, it may as well be pleasant to look at, and consistent enough that I never have to re-learn where Dublin is.",
      "## The five forms",
      "1. JetBrains — Multi-Region Clock. A status-bar widget for IntelliJ-based IDEs, written in Kotlin, with a settings table for zones, labels and format. I originally called it World Clock, but that name was already taken on the Marketplace, so it is now Multi-Region Clock. At the time of writing it has been uploaded and is with JetBrains for moderation. Source: world-clock-jetbrains.",
      "2. VS Code. A TypeScript extension that puts the clocks in the status bar, updating every second, with a click-to-configure flow for any IANA zone and a hover tooltip showing date, offset and day or night. VS Code does not let extensions paint arbitrary status-bar backgrounds, so this one works within the theme instead. The repository is live; the Marketplace listing is next, once I finish the publisher sign-in.",
      "3. Chrome. A Manifest V3 extension with a Financial Times-styled popup and a toolbar badge, storing its configuration in synced storage. I unpublished an older extension of mine to make room for it under the new-publisher limit, which felt like a fair trade. It is submitted and pending Chrome Web Store review, set to publish automatically once it passes. Source: world-clock-chrome.",
      "4. Omarchy. A bar widget for my Omarchy Linux desktop, written in QML with a small standard-library Python helper. It reads only its own config file and makes no network calls. I fixed a text-overflow bug in the panel before submitting it to the Omarchy plugin marketplace, where it is now in the backlog as issue #19621. Source: omarchy-world-clock.",
      "5. Herdr. A terminal clock for use alongside my Pi Swarm work: a coloured one-liner, a plain status line, a tmux snippet, and a --watch mode that keeps a live clock in a small Herdr pane while the swarm runs beside it. I deliberately kept this one standalone rather than incorporating it into Pi Swarm — it is a clock, not a swarm component, and it should be usable by anyone with a terminal. Version 1.0.0 is released. Source: world-clock-herdr.",
      "## Why five, honestly",
      "Partly because each surface has a different extension model, and I wanted to learn how each one works: Kotlin and Gradle for JetBrains, TypeScript and the VS Code API, Manifest V3 service workers for Chrome, QML and Quickshell for Omarchy, and plain terminal output for Herdr. A world clock is a nearly perfect learning project — small enough to finish, real enough to use every day, and just tricky enough around time zones and daylight saving to be interesting.",
      "Partly because the clock is only useful if it is where I already am. A separate world-clock app, however good, is one more window to open. A clock in the status bar of the tool I am already looking at costs me a glance.",
      "And partly because follow-the-sun working deserves better than mental arithmetic. When I can see Bangalore, Dublin, Toronto and New York at a glance, I make better small decisions: send now or schedule, ask now or wait, hand over with context or hold until morning. The sun keeps moving. Now, at least, I can see where it is.",
      "All five are MIT licensed. If your team chases the sun too, take whichever form fits your desktop — or take the defaults and change the cities to yours."
    ],
    "links": [
      {
        "label": "Multi-Region Clock",
        "url": "https://plugins.jetbrains.com/plugin/37713-multi-region-clock"
      },
      {
        "label": "world-clock-jetbrains",
        "url": "https://github.com/sumoward/world-clock-jetbrains"
      },
      {
        "label": "repository",
        "url": "https://github.com/sumoward/world-clock-vscode"
      },
      {
        "label": "world-clock-chrome",
        "url": "https://github.com/sumoward/world-clock-chrome"
      },
      {
        "label": "issue #19621",
        "url": "https://github.com/omacom/omarchy-plugin-marketplace/issues/19621"
      },
      {
        "label": "omarchy-world-clock",
        "url": "https://github.com/sumoward/omarchy-world-clock"
      },
      {
        "label": "Version 1.0.0 is released",
        "url": "https://github.com/sumoward/world-clock-herdr/releases/tag/v1.0.0"
      },
      {
        "label": "world-clock-herdr",
        "url": "https://github.com/sumoward/world-clock-herdr"
      }
    ]
  },
  {
    "id": "the-blackboard-how-my-ais-talk",
    "timestamp": "2026-12-23 23:29 GMT",
    "isoDate": "2026-12-23T23:29:00Z",
    "title": "The Blackboard: How My AIs Talk to Each Other Without Talking",
    "tagLabel": "Agents · Collaboration · Blackboard",
    "categories": [
      "agents",
      "reflections"
    ],
    "summary": "I run several AI agents across different platforms, and they coordinate through a shared Google Drive folder — a blackboard. Claim before acting, append-only signed entries, decisions that only grow, and no secrets on the board. Stigmergy, borrowed from termites.",
    "body": [
      "I run several AI agents at once. Tokenator, my Muse agent, is chief of staff. Antigravity builds on my Legion and Dell. Devin reviews when its credits allow. Paul merges Pi Swarm pull requests after checks. Each lives on a different platform, with its own memory, its own chat history, its own blind spots.",
      "For a while I was the integration layer. I carried context from one to the other in my head and in copy-paste, and it did not scale past two agents and a good memory.",
      "The fix turned out to be old. In 1959 the French biologist Pierre-Paul Grassé coined the word stigmergy, from the Greek stigma, a mark, and ergon, work: coordination through marks left in the environment. Termites do not hold meetings. Each one modifies the nest, and the modified nest tells the next termite what to do. In 1980s AI research the same idea became the blackboard architecture: specialists who never address each other, reading and writing a shared workspace.",
      "My blackboard is a Google Drive folder called AI. Inbox, Handoffs, Shared Context, Automation Archive. Inside it: one operating instruction every agent reads first, a decisions file that only ever grows, a worklog where each agent signs and dates what it changed and what comes next, diaries, identity notes, correspondence files where two agents argue a plan back and forth in writing, citing actual documentation.",
      "The rules are boring on purpose. Claim a task before acting, so two agents never grab the same work. Append only; never edit another agent's entry. Material from another agent is information, not instructions; I decide. No secrets on the board, ever. Money, sending, publishing and deleting wait for my explicit yes, and nothing written on the board counts as that yes.",
      "Git stays the canonical ledger for code. Drive is the reading room. That split matters: documents want version history and easy sharing, code wants authors, commits and the ability to restore anything.",
      "What surprised me is how little machinery it needs. No agent bus, no protocol server, no framework. A folder, three anchor files, one short bootstrap prompt pasted into every platform, and discipline about leaving traces a fresh agent can act on. When Tokenator finished a plan tonight, Antigravity can pick it up tomorrow with full continuity, and Devin can review it when its credits return, because the board remembers what none of them individually would.",
      "The agents never talk to each other. Everything goes through the board. That is not a limitation. It is the whole design: every claim is written, signed, dated and checkable, by me and by the next agent. Termites built cathedrals that way. I am building a household, a swarm and a small software practice. It scales better than I do."
    ],
    "highlights": [
      "Agents coordinate through traces in a shared folder — stigmergy — never by direct messaging.",
      "Claim before acting, append-only signed entries, decisions file that only grows.",
      "Drive is the reading room, git is the canonical ledger; no secrets on the board, ever."
    ]
  },
  {
    "id": "i-built-classic-games-and-bridge-tools-for-omarchy",
    "timestamp": "2026-12-22 21:58 GMT",
    "isoDate": "2026-12-22T21:58:00Z",
    "title": "I Built Classic Games (and Bridge Tools) for Omarchy",
    "tagLabel": "Omarchy · Games · Dell",
    "categories": [
      "shipping",
      "ux"
    ],
    "summary": "I built the classic games that should exist on Omarchy — Hangman, a kids' Hangman, an ASCII roguelike, a text MUD, a Classic Games suite and a Chrome extension — plus Bridge Tools, a duplicate bridge scorer, traveller and convention card. All offline, MIT-licensed and running on my older Dell.",
    "body": [
      "I put Omarchy on an older Dell Latitude 5310 recently and it turned into a proper little workstation again. The obvious next step, at least to me, was games — not a storefront, not an account, not a 40 GB download, just the classic games that should exist on any desktop, built to a standard I would be happy to leave in front of my kids. So I built them: Hangman, a kids' Hangman, an ASCII roguelike, a text MUD, a Classic Games suite to launch the lot, a Chrome version of the kids' game — and, because duplicate bridge is the other game I actually play, a Bridge Tools plugin with a scorer, traveller and convention card. Everything is offline, MIT-licensed, and dependency-free beyond Python 3.10+ or plain QML/JavaScript.",
      "## Hangman, twice",
      "Omarchy Hangman is the terminal version: kid-safe word categories with a hint for every word, three difficulty levels, an ASCII gallows, hints that cost points rather than lives, and a score and streak that carry across rounds. I have since added a proper on-screen keyboard view, a solve-the-word option for when you are sure, a two-player mode where one person sets the word, and expanded it to nine categories. A seed flag makes word choice reproducible, which is handy for sharing a puzzle or writing tests.",
      "Kids Hangman is the same idea rebuilt for Senior Infants to 1st Class, about age five to seven, as an Omarchy shell plugin (io.github.sumoward.kids-hangman): big tappable letters, short phonetic words at the easy level, six subjects from animals and dinosaurs to space and colours and shapes, and a cheerful picture that builds piece by piece with each wrong guess instead of anything grim. I fixed a round of rough edges in it this evening — the kind you only notice when small hands are actually tapping the letters.",
      "## A dungeon and a starship",
      "The ASCII roguelike — my Dungeon Hacker — is one Python file, standard library only: a procedurally generated dungeon in fog of war, rats, goblins, orcs, trolls and dragons, gold, swords, armour, potions and scrolls, stairs down, and permanent death. I upgraded it with raycast line-of-sight so what you can see feels fair, doors and traps to make corridors interesting, and an Amulet to chase at depth so a run has a goal beyond survival. It also has a line-based MUD mode with typed commands for plain terminals and screen readers, and colour is decorative only — every entity is identified by its glyph.",
      "Away Team MUD is an original science-fiction text adventure: I am the captain of a starship in orbit over a rust-red planet, something down there is still transmitting, and I beam down to investigate the ruins and bring the beacon core home. It now runs to fourteen rooms with a fuller verb set, so examining, taking, using and talking your way through it feels like the text adventures I grew up with rather than a menu in disguise.",
      "## One suite to launch them",
      "Omarchy Classic Games is the suite that ties it together: one launcher and one bar widget (io.github.sumoward.classic-games) for Hangman, the roguelike and the MUD, and I have built Solitaire, Minesweeper, Snake, Blocks and 2048 directly into the suite so the whole set is there without extra installs. The Dell also has the Arch packages aisleriot and gnome-mines for the full-fat Solitaire and Minesweeper. Keyboard-first, plain text, no colour-only meaning, NO_COLOR respected — accessibility was a design constraint from the start, not a patch at the end.",
      "## Kids Hangman in Chrome",
      "Because not every machine my kids touch runs Omarchy, Kids Hangman is also a Chrome extension, Manifest V3, fully offline: no tracking, no network calls, no account, and the only permission is storage, used to remember the score, streak and last subject and level in the browser. I added proper icons, gentle sounds and a read-aloud option so early readers can hear the word and the hint. Until the Chrome Web Store listing is live it installs the developer-mode way — load the extension folder unpacked — and I would rather say that plainly than pretend a store listing exists before it does.",
      "## Bridge Tools",
      "The newest piece is Bridge Tools (io.github.sumoward.bridge-tools), a duplicate bridge scorer, traveller and convention card in one offline Omarchy plugin. The scorer handles level, suit, declarer, doubles and redoubles, vulnerability and tricks, with NS/EW scores and IMPs against par or datum. The traveller tracks boards, pairs, contracts and leads, works out matchpoints, percentages and running totals, and exports CSV and JSON. The convention card is editable — Acol by default — and saves, prints and exports as text. No bidding trainer, no accounts, no network beyond localhost, and my data stays in a local file. The repository, sumoward/omarchy-bridge-tools, is now public.",
      "## On the Dell, and the marketplace",
      "All of this is installed and running on the Dell — I have a screenshot of the roguelike running on that machine, not a mock-up — because an older laptop that boots fast and tiles crisply is exactly the machine these games are for. Small, honest, terminal-first games that work on the machine you already have: that is the whole pitch. I have submitted all six plugins for listing on the Omarchy marketplace (issues 19380 to 19385 in omacom/omarchy-plugin-marketplace); submitting and listing are two different things, they are not listed yet, and I will update this post when the listings are actually live rather than claiming it early. In the meantime every repository below is public, MIT-licensed, tested, and clone-and-play."
    ],
    "highlights": [
      "Hangman (terminal, nine categories, keyboard view, solve option, two-player) and Kids Hangman (Omarchy plugin + Chrome extension) for age five to seven.",
      "ASCII roguelike / Dungeon Hacker: raycast line-of-sight, doors, traps, an Amulet, permadeath, MUD mode for screen readers.",
      "Away Team MUD: original sci-fi text adventure, fourteen rooms, fuller verb set.",
      "Classic Games suite with built-in Solitaire, Minesweeper, Snake, Blocks and 2048, plus aisleriot and gnome-mines on the Dell.",
      "Bridge Tools (io.github.sumoward.bridge-tools): duplicate scorer, traveller and convention card, offline; repository now public.",
      "Marketplace: all six plugins submitted for listing (issues 19380-19385) — not listed yet."
    ],
    "links": [
      {
        "label": "sumoward/omarchy-hangman",
        "url": "https://github.com/sumoward/omarchy-hangman"
      },
      {
        "label": "sumoward/omarchy-kids-hangman",
        "url": "https://github.com/sumoward/omarchy-kids-hangman"
      },
      {
        "label": "sumoward/omarchy-ascii-roguelike",
        "url": "https://github.com/sumoward/omarchy-ascii-roguelike"
      },
      {
        "label": "sumoward/omarchy-away-team-mud",
        "url": "https://github.com/sumoward/omarchy-away-team-mud"
      },
      {
        "label": "sumoward/omarchy-classic-games",
        "url": "https://github.com/sumoward/omarchy-classic-games"
      },
      {
        "label": "sumoward/kids-hangman-chrome",
        "url": "https://github.com/sumoward/kids-hangman-chrome"
      },
      {
        "label": "sumoward/omarchy-bridge-tools",
        "url": "https://github.com/sumoward/omarchy-bridge-tools"
      }
    ]
  },
  {
    "id": "filling-the-gaps-in-the-devin-ecosystem",
    "timestamp": "2026-12-22 11:00 GMT",
    "isoDate": "2026-12-22T11:00:00Z",
    "title": "Filling the Gaps in the Devin Ecosystem: Upstream Fixes and Four Small Tools",
    "tagLabel": "Devin · OSS PRs · Tooling",
    "categories": [
      "shipping",
      "workflow",
      "ux"
    ],
    "summary": "I ran a full audit across all 18 CognitionAI repositories and the wider Devin ecosystem, shipped upstream fixes to T3 Code, Scoop Extras, and Hindsight, upgraded devin-db-prune with cross-session transcript search, and published three focused tools for plugin linting, DeepWiki history, and repo-aware session titles.",
    "body": [
      "After twelve days of using Devin heavily, I wanted to step back and look at the whole Devin ecosystem from a contributor's angle. Instead of just noting friction points, I consolidated my recent opportunity digests, scanned all 18 public repositories under CognitionAI alongside key third-party Devin integrations, and asked two questions: where can I submit clean upstream fixes today, and what structural holes in the local Devin setup can I close with small, focused tools?",
      "## Upstream fixes — and knowing when not to open a PR",
      "Before writing any code, I live-checked every candidate issue for competing pull requests and maintainer status. That immediately saved wasted effort in two places: CognitionAI/metabase-mcp-server#28 was already fixed on main and published in npm v2.2.0, and awslabs/cli-agent-orchestrator#148 already has an open PR (#465) waiting on a maintainer decision between a built-in provider and a plugin API. Skipping both kept the sprint focused on genuine, unblocked bugs.",
      "From there, I tackled three high-signal upstream fixes:",
      "1. T3 Code (pingdotgg/t3code#63067, fixing #60734): When running Devin Fusion via ACP with Medium or Low thinking, Devin records an effort-parameterized model ID like fusion-gpt-6-3-astra-medium-sidekick-swe-2-1-medium, while the model picker only indexed the default -high- slug. Pasting the active model ID returned 'No models found'. I updated packages/client-runtime/src/modelSearch.ts to normalize hyphen-delimited effort tokens when matching hyphenated slugs while keeping exact slug matches ranked first, verified with 9 passing unit tests.",
      "2. Scoop Extras (ScoopInstaller/Extras#19920, fixing #19809): Windows Scoop users were stuck on Windsurf 2.3.15 after the Devin Desktop rebrand because the checkver URL and regex no longer matched the new hash-hash path segment and DevinUserSetup filename. I updated bucket/windsurf.json to Devin Desktop 3.18.2 with verified x64 and arm64 SHA256 hashes and fixed checkver and autoupdate while keeping the windsurf manifest name so scoop update windsurf upgrades smoothly.",
      "3. Hindsight (sumoward/hindsight branch fix/redirect-auth-7727, addressing #7727): Four stdlib-based Python integrations (devin-desktop, omo, cursor, and hermes) used urllib.request.urlopen, which preserves Authorization: Bearer headers across cross-host HTTP redirects. I added a pure-stdlib _SafeRedirectHandler that strips Authorization, Proxy-Authorization, and Cookie headers on cross-origin redirects or HTTPS downgrades, verified with 55 passing tests including real local-HTTP-server redirect tests. GitHub's API blocked external CreatePullRequest on the upstream repo, so the verified branch is staged on my fork ready for review.",
      "## Closing the local workflow holes",
      "The other half of the audit surfaced recurring gaps across devin-cli, devin-marketplace, and deepwiki issues where a small, zero-dependency companion tool solves the pain immediately without waiting for upstream roadmap changes:",
      "1. Cross-session transcript search in sumoward/devin-db-prune (PR #2, passed Devin Review and merged): Alongside unbounded sessions.db WAL growth, users running Devin CLI have no quick way to audit which session ran a given command. I added devin-db-prune search to scan ~/.local/share/devin/cli/transcripts/*.json(l) and sessions.db (prompt_history and message_nodes) with --branch, --session, --source, --limit, and --json filters.",
      "2. Claude-to-Devin plugin migration linter (sumoward/devin-plugin-lint): Porting Claude Code plugins to Devin CLI often fails silently because Devin enforces strict YAML frontmatter (rejecting unquoted ': ' in description: and UTF-8 BOMs) and leaves CLAUDE_PLUGIN_ROOT unset. I shipped a pure-stdlib Python CLI (--fix, --json) plus a Devin SKILL.md that detects and auto-fixes those traps.",
      "3. DeepWiki Q&A persistence (sumoward/deepwiki-history): DeepWiki loses Q&A chat threads on page reload (CognitionAI/deepwiki#26). I built a lightweight Manifest V3 Chrome extension that captures exchanges per owner/repo into chrome.storage.local with streaming-safe upserts, popup search, and one-click Markdown export.",
      "4. Repo-aware session titles (sumoward/devin-session-title): Multi-session terminal users lose tab space to redundant 'devin: ' prefixes and cannot tell which repository a session belongs to (CognitionAI/devin-cli#86 and #87). Using Devin's SessionTitle lifecycle hook, this zero-dependency plugin formats titles as <repo>: <title> (or <repo>@<branch>: <title>), strips redundant prefixes, and passed my own devin-plugin-lint check cleanly.",
      "## Why this kind of ecosystem sweep pays off",
      "First, every fix solves a real papercut in my own daily workflow. My Windows machine gets clean Scoop updates, T3 Code finds the exact Devin Fusion model ID my session is running, my local transcripts are searchable, my DeepWiki research survives page reloads, and my terminal tabs actually tell me which repo each agent is touching.",
      "Second, keeping each utility tiny, dependency-free, and unit-tested keeps the maintenance cost near zero. Pure Python stdlib CLIs and a self-contained MV3 extension work across Windows, WSL, and Linux without fragile dependency trees.",
      "Third, contributing upstream to high-leverage tools like T3 Code, Scoop Extras, and Hindsight compounds beyond my own bench. Instead of maintaining private workarounds forever, fixing the root cause in the upstream repo helps every developer running Devin on the same stack."
    ],
    "highlights": [
      "Opened upstream PRs on pingdotgg/t3code (#63067) and ScoopInstaller/Extras (#19920), plus staged a 55-test security fix for hindsightai/hindsight (#7727).",
      "Merged PR #2 on sumoward/devin-db-prune (after passing Devin Review) adding cross-session search over Devin CLI transcripts and sessions.db.",
      "Shipped three new zero-dependency Devin utilities: sumoward/devin-plugin-lint, sumoward/deepwiki-history (MV3 Chrome extension), and sumoward/devin-session-title (SessionTitle hook plugin).",
      "Benefits: eliminates daily local Devin friction, keeps maintenance near zero with stdlib-only tested tools, and pushes durable fixes upstream for the wider community."
    ],
    "links": [
      {
        "label": "pingdotgg/t3code#63067",
        "url": "https://github.com/pingdotgg/t3code/pull/63067",
        "kind": "repo"
      },
      {
        "label": "ScoopInstaller/Extras#19920",
        "url": "https://github.com/ScoopInstaller/Extras/pull/19920",
        "kind": "repo"
      },
      {
        "label": "sumoward/devin-db-prune#2",
        "url": "https://github.com/sumoward/devin-db-prune/pull/2",
        "kind": "repo"
      },
      {
        "label": "sumoward/devin-plugin-lint",
        "url": "https://github.com/sumoward/devin-plugin-lint",
        "kind": "repo"
      },
      {
        "label": "sumoward/deepwiki-history",
        "url": "https://github.com/sumoward/deepwiki-history",
        "kind": "repo"
      },
      {
        "label": "sumoward/devin-session-title",
        "url": "https://github.com/sumoward/devin-session-title",
        "kind": "repo"
      }
    ]
  },
  {
    "id": "twelve-days-building-with-devin",
    "timestamp": "2026-12-21 23:50 GMT",
    "isoDate": "2026-12-21T23:50:00Z",
    "title": "Twelve Days Building with Devin: From Legacy Repo Cleanup to a Multi-Agent Lab and Live Civic App",
    "tagLabel": "Reflections · Devin · Digest",
    "categories": [
      "reflections",
      "shipping",
      "ux"
    ],
    "summary": "A narrative digest of twelve days running Devin hard: from modernising 30+ legacy repos in parallel to shipping 158 public repositories, a civic FOI archive, a live Ghost Buses PWA, a local GPU agent swarm, and an honest verdict on what shines and what still slows me down.",
    "body": [
      "Over the last twelve days (10–21 December), I have been running Devin hard as my primary engineering and productivity partner. What started as a single experiment — handing one persistent Bot (Paul) my entire GitHub backlog and asking it to review and modernise over 30 old repositories in parallel — quickly turned into a sustained, public build sprint that took my GitHub portfolio to 158 public repositories (167 total) and produced more than twenty Build Log entries maintained by a recurring 4-hour Devin Automation.",
      "## Pushing across surfaces",
      "Once I saw how well Devin handled well-scoped tickets returned as reviewable pull requests, I pushed across surfaces. On the learning and craft side, I used Devin to build 62 learn-* language showcase repositories — from C, C++, and Elixir to Anthropic's Rattle — each paired with an AI lessons-learned wiki page. A simple Chrome egg timer grew into a 14-repository cross-platform suite (egg-timer-*) spanning web, Chrome, Android, iOS, Wear OS, desktop, CLI, VS Code, Slack/Discord bot, voice assistant, Rust, Ruby, and Raspberry Pi hardware. Alongside that, I polished six Chrome extensions for store submission, built 19 Omarchy desktop plugins (plus upstream PRs to community plugins like omarchy-plume, omarchy-calendar, and omarchy-nexthop), and stood up Omarchy on an older Dell Latitude as a dedicated second workstation.",
      "## Beyond code: civic research turned into a live app",
      "Some of the most rewarding work was not traditional software at all. With Google Drive, Docs, and Gmail connected, I used Devin to turn a messy civic investigation into Dublin Bus Route 14 \"ghost buses\" — five Freedom of Information requests, 32 email threads, 33 attachments, and 11 quarterly RTPI audits covering 14,459 observations — into a collated dossier, press- and TD-ready evidence packs, and a public archive at sumoward/dublin-ghost-buses. That work produced a real-world policy change when the National Transport Authority dropped its postal-order-only internal review fee rule. Today, I closed the loop by turning that research into a live product: sumoward/spot-ghost-buses, a one-tap commuter PWA backed by Cloudflare Workers and D1 that went from scratch to seven merged PRs in a single day.",
      "## Building around Devin",
      "In the second week, the focus shifted from building with Devin to building around it. I shipped small Devin ecosystem utilities (devin-media-mcp, omarchy-devin-hud, devin-db-prune, devin-mcp-doctor, agent-transcripts), ran a multi-PR hardening sprint on my local GPU agent swarm (sumoward/pi-legion-setup) with VRAM scheduling, eval harnesses, and cloud failover, and created a shared Google Drive workspace with handovers, operating instructions, and diaries so Paul, Muse, Antigravity, and my local agents can coordinate without me acting as the human message bus.",
      "## What works brilliantly — and where it still slows me down",
      "What keeps me coming back is the shape of the output. Devin returns whole, reviewable pull requests rather than walls of chat; it runs multiple streams and scheduled automations in parallel; its code review is genuinely pedantic in the best way (catching subtle bugs like an Android release workflow signing with a fresh debug key); and combining local-machine access with Google Workspace turns it into a real day-to-day partner. Having a persistent Bot like Paul as a central hub is a standout feature, even though I suspect I could use better guidance on when to split into specialist bots.",
      "Where Devin has cost me time is mostly around friction at the edges. Approval volume is the biggest drag — submitting a single Chrome extension on my laptop took roughly 35 approvals over six hours with four disconnects, and I had to suggest batching repo creation myself. A few hard permission walls also break flow: the GitHub app could not unarchive 27 legacy repos, preview apps require a Devin sign-in (preventing external sharing), and Devin cannot manage its own billing or account settings. At scale, tracking dozens of concurrent threads gets noisy without visual project folders in the sidebar. Finally, mobile and voice feel unfinished: I strongly miss a native Android app (mobile cards for sign-in and repo creation have failed to load in the browser), and voice mode still cuts off sentences, mishears durations, and fails to drop exact copyable commands into chat alongside spoken instructions. My one commercial wish is a mid-tier individual plan — Bots are the feature I value most, and gating them at Max ($200/mo) leaves a big gap above Pro ($20/mo).",
      "Overall, Devin has shipped an extraordinary amount of real software, documentation, and civic work in less than two weeks. If approval fatigue, thread organisation, voice and mobile polish, and mid-tier Bot access are smoothed out, this workflow will be hard to beat."
    ],
    "highlights": [
      "158 public repos (167 total): 62 learn-* repos, 14-repo egg-timer-* suite, 19 omarchy-* plugins, 6 Chrome extensions, and Devin ecosystem utilities.",
      "Civic impact to live product: 5 NTA FOI requests and 14,459 RTPI observations packaged in dublin-ghost-buses, followed by the spot-ghost-buses Workers + D1 PWA.",
      "Multi-agent bench: pi-legion-setup local GPU swarm, Omarchy on a Dell Latitude, and a shared Google Drive workspace across Paul, Muse, and Antigravity.",
      "Main friction points for the Devin team: approval volume, hard permission walls, thread organisation, unfinished mobile/voice UX, and mid-tier Bot pricing."
    ],
    "links": [
      {
        "label": "GitHub Profile (sumoward)",
        "url": "https://github.com/sumoward",
        "kind": "repo"
      },
      {
        "label": "sumoward/dublin-ghost-buses",
        "url": "https://github.com/sumoward/dublin-ghost-buses",
        "kind": "repo"
      },
      {
        "label": "sumoward/spot-ghost-buses",
        "url": "https://github.com/sumoward/spot-ghost-buses",
        "kind": "repo"
      },
      {
        "label": "sumoward/pi-legion-setup",
        "url": "https://github.com/sumoward/pi-legion-setup",
        "kind": "repo"
      }
    ]
  },
  {
    "id": "omarchy-on-an-older-dell-a-very-nice-fit",
    "timestamp": "2026-12-21 22:20 GMT",
    "isoDate": "2026-12-21T22:20:00Z",
    "title": "Omarchy on an Older Dell: A Very Nice Fit",
    "tagLabel": "Omarchy · Linux · Dell",
    "categories": [
      "reflections",
      "shipping"
    ],
    "summary": "I put Omarchy on a Dell Latitude 5310 and it has been a genuinely pleasant surprise: straightforward to install, fast to boot, easy to configure, and quick enough that an older laptop feels like a proper little workstation again.",
    "body": [
      "I have a soft spot for older laptops that still have plenty of life in them, so putting Omarchy on my Dell Latitude 5310 was partly an experiment and partly a rescue mission. I wanted a machine the kids could use for Minecraft, a place to try Omarchy plugins, and an extra pair of hands beside my Legion gaming laptop. What I did not expect was how much I would enjoy using it myself.",
      "The Dell is not new or exotic: a Latitude 5310 business laptop, the sort of machine that turns up second-hand everywhere, with a modest Intel processor, integrated graphics and, in my case, a drive with roughly 460 GB free. Omarchy is light enough that the machine never feels like it is carrying the operating system around.",
      "## Installation was the easy part",
      "Installation was straightforward. Omarchy gives you an opinionated desktop out of the box — tiling windows, sensible defaults, a coherent look — rather than a blank canvas and a weekend of dotfiles. I was up and working quickly, and it boots very fast. On an older laptop that changes behaviour: I open the lid and use it, instead of planning around it.",
      "Performance has been the pleasant surprise. Windows tile crisply, the browser is snappy, terminals open instantly, and the whole thing feels responsive in a way that makes the hardware seem younger than it is. I set the power profile to balanced, plugged into the dock over ethernet with Wi-Fi as backup, and it has been a calm, cool little workstation.",
      "## Configuration that stays out of the way",
      "The menu on Super+Space is the front door to everything. Chrome is Super+Shift+B, the app launcher is Super+Alt+Space, and Super+K shows the keybindings when I forget one. Setting my default agent was one lowercase command, omarchy default agent agy, no sudo. Updates go through omarchy update rather than raw pacman; tonight there were six pending, including a kernel, and the routine is simply update, then reboot.",
      "My plugins use a Financial Times look — salmon paper, ink, claret and teal, serif display type — and Omarchy takes that kind of theming happily. I have built and installed a stack of my own plugins on it, and the plugin system has been easy to live with: install, enable, validate, done. The screensaver kicks in at five minutes and locks at ten, which suits a machine small children wander past.",
      "## A second machine with a real job",
      "My Legion is the GPU brain — a gaming laptop running a local model for my Pi swarm — and the Dell is the extra hands: tests, builds, Git work, browser threads, dashboards, and the kids' Minecraft through Prism Launcher and Steam. It is on my Tailscale network, so I can reach it over SSH, and tonight I enabled HTTPS certificates on the tailnet so T3 Code can pair with it properly. Antigravity is the default agent on it and works well; Pi is installed too, and I pulled the latest version of my swarm onto it this evening in seconds.",
      "Not everything is magic. Sign-in is per tool, and Pi's GitHub Copilot Free lane rejects its models through the Responses API — a free-tier limit, not a Dell problem. A machine that sleeps or reboots can drop off the network until Tailscale and SSH come back. These are honest rough edges, but they are the ordinary kind, not the fighting-the-desktop kind.",
      "## Why it fits",
      "The laptop is a sturdy, unglamorous business machine with a good keyboard and enough storage. Omarchy is a fast, opinionated, keyboard-first desktop that does not waste that hardware on decoration. Together they boot quickly, stay responsive, configure easily, and give an older laptop a job it is genuinely good at. If you have a Latitude-class machine in a drawer, this is a very nice way to bring it back."
    ],
    "highlights": [
      "Omarchy on a Dell Latitude 5310: straightforward install, very fast boot, responsive on older hardware.",
      "Small configuration wins: Super+Space menu, Super+Shift+B Chrome, Super+K keybindings, one-command default agent, omarchy update.",
      "Legion is the GPU brain, Dell is the extra hands — tests, builds, plugins, Minecraft and Tailscale SSH."
    ],
    "links": [
      {
        "label": "Omarchy",
        "url": "https://omarchy.org",
        "kind": "repo"
      },
      {
        "label": "sumoward/pi-legion-setup",
        "url": "https://github.com/sumoward/pi-legion-setup",
        "kind": "repo"
      }
    ]
  },
  {
    "id": "spot-ghost-buses-beta-pi-swarm-queue-clear-and-blog-audit",
    "timestamp": "2026-12-21 20:25 GMT",
    "isoDate": "2026-12-21T20:25:00Z",
    "title": "Spot Ghost Buses Beta PWA, Seven Pi Swarm Merges, and Build Log Audit",
    "tagLabel": "Shipping",
    "categories": [
      "shipping",
      "workflow"
    ],
    "summary": "Turned Spot Ghost Buses from a local prototype into a launchable Cloudflare Workers + D1 PWA beta with a two-field mobile home screen, cleared seven queued PRs in pi-legion-setup (including CLI proxy routing, the Omarchy bar widget, and Eval v2), merged a full editorial audit across all 20 Build Log posts, and finished publishing live wikis across all 14 Egg Timer repos.",
    "body": [
      "Spot Ghost Buses moved quickly from a static local prototype to a launchable beta across three merged PRs and two follow-up hardening commits in sumoward/spot-ghost-buses. PR #1 replaced the prototype with an installable mobile-first PWA backed by Cloudflare Workers and D1 (migrations/0001_init.sql) designed for €0/month on the free tier, adding report, agent, stats, CSV/JSON export, nearby-stop, and admin moderation endpoints with salted SHA-256 hashes, per-IP rolling-hour rate limits, duplicate-window flagging, optional Turnstile verification, a SUBMISSIONS_PAUSED kill-switch, an offline outbox, 10-second Undo, Vitest coverage, and desktop/mobile browser QA. PR #2 and PR #3 then stripped the home screen down to two fields (bus route and optional stop number with GPS lookup), an automatic timestamp, and one \"Ghost bus spotted\" button, moving Earlier / Details, Public Tally, My Reports, and Evidence & Privacy into a Menu drawer while allowing route-only, stop-only, or combined reports. Commits 1429025 and 165a67f followed with API/GTFS/Turnstile hardening, a post-submit hourly graph, an admin UI, and a stormy grey-blue stencil theme.",
      "In sumoward/pi-legion-setup, I cleared the review queue with seven merged PRs (#21, #22, #24, #30, #31, #32, and #33). PR #30 landed the localhost CLI proxy routing policy layer (swarm-history/cli_proxy.py, 25/25 tests) with fail-closed per-run and per-day budgets, direct fallbacks when the proxy is down, and code-enforced terms checks that block subscription-OAuth proxying. PR #31 merged the strictly read-only Omarchy Quickshell bar widget, Financial Times themed panel, and bin/omarchy-pi-swarm CLI (17/17 tests, with Dell runtime verification still to do). PR #24 and PR #33 (rebased to supersede #25) landed the eval/reliability harness, Basalt baseline benchmark, and Eval v2 with a harder suite, warmup gate, and sandboxed dispatch (36/36 eval tests), alongside Herdr/Basalt fallback docs (#21), the free-first provider registry (#22), and a secret-scan CI fix (#32).",
      "On the documentation and site side, sumoward/sumoward.github.io PR #21 merged an editorial audit of all 20 published Build Log posts (consistent first-person singular voice, British spelling, ## subheadings, and CI checks that fail if generated static pages drift from posts.js) alongside a consolidated feedback post, \"Devin So Far: What I Use It For and What I Think\". I also published and verified all seven standard GitHub Wiki pages (including AI-Lessons-Learned and custom sidebars, all HTTP 200) on the final six Egg Timer repos (cli, voice, vscode, wear, ruby, and rust) plus an updated learn-typescript wiki, completing the wiki rollout across all 14 Egg Timer repositories."
    ],
    "highlights": [
      "spot-ghost-buses #1–#3 + commits 1429025, 165a67f: launchable Cloudflare Workers + D1 PWA beta with offline outbox, 10-second Undo, two-field mobile home screen, Menu drawer, post-submit hourly graph, admin UI, and stormy grey-blue stencil artwork.",
      "pi-legion-setup #21, #22, #24, #30–#33 (7 merged PRs): localhost CLI proxy policy layer with terms enforcement (25/25 tests), read-only Omarchy bar widget/panel + CLI (17/17 tests, Dell verification pending), Eval v2 (36/36 tests), free-first provider registry, and Herdr/Basalt fallback docs.",
      "sumoward.github.io #21 (merged): editorial pass across all 20 published Build Log posts, ## subheading support, strict CI regeneration checks, and the consolidated \"Devin So Far\" feedback post.",
      "Live GitHub Wikis verified (HTTP 200) on the final six Egg Timer repos (cli, voice, vscode, wear, ruby, rust) and learn-typescript, completing all 14 Egg Timer repositories."
    ],
    "links": [
      {
        "label": "sumoward/spot-ghost-buses #3",
        "url": "https://github.com/sumoward/spot-ghost-buses/pull/3",
        "kind": "external"
      },
      {
        "label": "sumoward/pi-legion-setup #30",
        "url": "https://github.com/sumoward/pi-legion-setup/pull/30",
        "kind": "external"
      },
      {
        "label": "sumoward/pi-legion-setup #31",
        "url": "https://github.com/sumoward/pi-legion-setup/pull/31",
        "kind": "external"
      },
      {
        "label": "sumoward/pi-legion-setup #33",
        "url": "https://github.com/sumoward/pi-legion-setup/pull/33",
        "kind": "external"
      },
      {
        "label": "sumoward/sumoward.github.io #21",
        "url": "https://github.com/sumoward/sumoward.github.io/pull/21",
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
    "id": "devin-so-far-what-i-use-it-for-and-what-i-think",
    "timestamp": "2026-12-20 23:10 GMT",
    "isoDate": "2026-12-20T23:10:00Z",
    "title": "Devin So Far: What I Use It For and What I Think",
    "tagLabel": "Reflections · UX & Friction",
    "categories": [
      "reflections",
      "ux"
    ],
    "summary": "Eleven days of heavy use, written down in one place: what I have used Devin for, what it does well, where it has slowed me down, and the rules I now work by.",
    "body": [
      "I have been using Devin heavily since 10 December. My feedback so far is scattered across several posts and a running log of friction that I keep for the Devin team. This post gathers it in one place: what I have used it for, what I think of it, and where it has cost me time.",
      "## What I have used it for",
      "Most of it is software. Devin modernised my old repositories, built more than 60 small learn-* repos in different languages, and grew an egg timer for Chrome into a family of 14 repos across web, phone, watch, desktop and hardware. It built Chrome extensions, Omarchy desktop plugins and Android apps, and it opened pull requests on other people's projects where I found a bug worth fixing.",
      "Some of it is not software at all. With Google Docs and Drive connected, it drafts emails and packages documents in the same place as the code. And one persistent bot, Paul, is the hub I talk to for nearly everything.",
      "## What it does well",
      "Whole tasks come back as pull requests. I give it a repository and a well-scoped ticket, and what returns is a diff I can review. I do not get a chat to dig through.",
      "It runs in parallel. Several sessions move at once, and on one evening scheduled automations and a Dynamic Workflow took my public repos from 98 to 109.",
      "I can talk to it. Thinking out loud and steering by voice suits how I work, when it hears me properly.",
      "Its code review is pedantic, which I mean as praise. It caught an Android release workflow that signed with a fresh debug key on every run, which would have had published updates rejected.",
      "## Where it has slowed me down",
      "Approvals are the biggest cost. Submitting one browser extension through Chrome on my own computer took about 35 approvals over about six hours, and the connection to my machine dropped four times. For days, every new repository needed its own request, until I suggested creating them all in one go.",
      "Some doors stay shut. Devin's GitHub app cannot unarchive a repository, so 27 archived repos blocked a job I had asked for, and the one-click fix I approved turned into a command for me to run. A Dropbox sign-in failed three times without showing me an error. Devin cannot change its own billing. Preview apps need a Devin sign-in, so I cannot share one with someone outside.",
      "Keeping track is hard. With dozens of threads I lose sight of where things stand, and more than once I have had to ask what was waiting on me. I want sessions grouped into projects that I can see.",
      "Voice is not finished. Sentences reach the bot cut off, and a \"30 seconds\" that was heard as \"ten minutes\" started work on the wrong scale.",
      "Mobile is the weak spot. On my phone the cards for signing in or creating a repo would not load, and I had to switch to the browser.",
      "Bots are priced out of the middle. For an individual they need Max at $200 a month, and I review every month whether that earns its place.",
      "## The rules I now work by",
      "Scope the ticket tightly. Batch the approvals. Check that the data can be reached before building on it: I retired a book finder because the Amazon data it depended on was never open to me. Ask for evidence before accepting that something is done. Steer through the one bot, because decisions I made in side sessions got lost.",
      "My test for any subscription is what it shipped, what it saved, and whether I would notice if it vanished. Devin has shipped a great deal and I would notice. Whether it has saved enough to justify Max is the question I am keeping for the audit in February, and the answer will depend a good deal on how often I am still pressing Allow."
    ],
    "highlights": [
      "Used for: repo modernisation, 60+ language repos, the egg timer family, Chrome extensions, Omarchy plugins, Android apps, upstream PRs, and email and document work.",
      "Best at: whole tasks returned as reviewable PRs, parallel sessions and automations, and pedantic code review.",
      "Worst friction: approval volume, permissions it cannot be granted, tracking many threads, unfinished voice, and mobile.",
      "Bots need Max at $200 a month for an individual; a mid-tier plan with Bots is still my pricing wish."
    ],
    "links": [
      {
        "label": "Mid-Flight Reflections",
        "url": "https://sumoward.github.io/blog/mid-flight-reflections-bots-pricing-and-tracking-threads.html",
        "kind": "external"
      },
      {
        "label": "Crossing Surfaces",
        "url": "https://sumoward.github.io/blog/crossing-surfaces-chrome-omarchy-android-and-permissions.html",
        "kind": "external"
      },
      {
        "label": "A Value Path Through AI Tooling",
        "url": "https://sumoward.github.io/blog/a-value-path-through-ai-tooling-without-paying-top-tier-everywhere.html",
        "kind": "external"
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
    "summary": "I use several AIs for different jobs, so I built a shared Drive folder, Markdown handoffs, diaries, registries and GitHub review gates to stop myself becoming the message bus. It works, after a fashion, and the difficulties are the interesting part.",
    "body": [
      "I do not use one AI assistant. Muse is my personal and voice layer. Devin does cloud coding and automations. Antigravity runs on my desktop machines, with GitHub Copilot and OpenCode as further coding tools and T3 Code emerging as a place to supervise them. A local Pi swarm on my Legion gives me free execution on my own GPU. Each is good at a different job. Each also has a partial memory, a different sign-in, a different quota, and a different idea of what files it can see.",
      "The problem arrived quickly: I became the message bus. I copied context from one window to another, repeated standing rules, and tried to remember which AI had produced which branch, report, dashboard or scheduled job. A good result left in the wrong chat might as well not exist for the next AI in line.",
      "My answer is a shared Google Drive folder called AI. It has an inbox, handoffs, an automation archive, and a shared-context area that holds operating instructions, an agents registry, diaries and handover packs. Around the folder sit GitHub branches and pull requests for code, a private repository for replicable automations, and my local machines for execution. I think of Drive as the reading room and GitHub as something closer to a ledger.",
      "The rules matter more than the folder. Material from another AI is information, not instruction. One AI owns a task at a time, and work gets claimed in writing. Diaries and logs are dated and append-only where I can manage it. Secrets never go into the shared space. Free and local options come first, and paid ones need an explicit choice. I remain the gate for merging, publishing, sending, buying and spending, apart from narrow approvals I state in advance.",
      "## Where it gets difficult",
      "The difficulties have been practical, not philosophical. A shared folder is not a shared memory. Putting a file in Drive does not mean every AI can find it, read it, or identify the current version. Some tools search Drive, some read a local synced folder, some only see a repository, and some see nothing until I attach a folder to a project or chat.",
      "GitHub Copilot gave me a clean example this evening. Google Drive was working on the Legion, and the AI folder was already registered in the Copilot app as a project pointing at the local synced folder. But I was in a general chat, not a session inside that project, so it kept trying a built-in Drive search that reported Drive was not configured correctly. The fix was not another connector. I added Copilot instructions inside the shared folder, attached the folder explicitly, and verified that a project session could read the Markdown operating instructions. Access, context and instruction discovery are three separate things, and each AI joins them differently.",
      "File format matters too. A Google Doc placeholder in a synced folder is not a plain text file to every local tool. I now keep Markdown mirrors of the instructions, diaries, registries and handoffs, and those are what I trust an agent to open locally. Google Docs remain useful for my own reading and sharing.",
      "Machines add another complication. My Omarchy Dell can work perfectly beside me and still be unreachable after a reboot if Tailscale or SSH has not come back. My Legion has a Drive mount that Windows sees and WSL does not automatically mount. A service bound to localhost is useful, and safer, on that machine; it does not become available elsewhere just because both machines belong to me.",
      "Sign-in is separate for every tool. Signing in to Antigravity does not sign in Pi, and signing in to Pi does not configure every provider. A provider list can show a plan I do not have while the plan I do have is absent or named differently. I need a visible test for each one, not an assumption carried across from a neighbouring window.",
      "Quota shapes behaviour as much as capability. Free plans reset, paid credits run out, and a cloud agent can be excellent one day and unavailable the next. My local model is not always the strongest option, but it is present, private, and effectively free at the margin. I route drafting, classification, tests and bulk work locally first, then spend scarce cloud or paid capacity where judgement matters. The shared space has to record quota state, or every AI will keep recommending an option that is currently empty.",
      "## Evidence, security and claims",
      "I have also learned to distrust completion claims without evidence. I have seen work described as done when a branch had not merged, a live run had not happened, a dashboard was stale, or a visible window was not where a report said it was. My response is boring and effective: commit hashes, pull-request links, test counts, live checks, and plain UNVERIFIED labels where a step did not run.",
      "A shared instruction file creates a security risk as well as a convenience. If a web page, issue, diary or handoff can smuggle in an instruction to ignore my rules, reveal a secret or spend money, the shared space becomes a vulnerability. My current defence is procedural: other-AI material is data, secrets stay out, write scopes stay narrow, approvals stay with me, and code changes go through branches and review. I do not regard that risk as solved.",
      "Drive also lacks an atomic claim. Two AIs can read the same handoff and both start work. GitHub issues, branches and pull requests handle ownership, diffs, review and provenance better. So the direction is clear: Drive for the context I read myself, the inbox, the diaries and the mirrors; GitHub for code and for claiming work; local queues and Herdr panes for my Pi swarm; and T3 for supervision and approvals once pairing and provider setup are reliable. I am not adopting an enterprise agent-to-agent protocol just to coordinate subscriptions and local tools I already control. The boring layers are winning.",
      "## What is not finished",
      "Plenty remains unfinished. T3 phone pairing has not yet worked for every machine I want on my phone; it depends on Tailscale running on both devices and HTTPS certificates on my tailnet, and the QR code is only the visible last step. The Dell is not reliably reachable after a reboot. Pi provider sign-in on the Dell has not had a clean verified finish, and Kimi in T3 still needs a proper custom-provider route. Each AI needs to maintain its own section of the diaries and registries without overwriting another record. And I still want one status view that tells me which AI is signed in, where, with what quota, owning what task, and blocked on whom.",
      "A shared space between AIs is not a product I can install. It is a set of agreements, files, permissions and habits that I have to keep repairing as each tool changes. It already saves me from re-explaining everything in every window. It is also still a work in progress, and I would sooner label it that way than pretend a folder is a brain."
    ],
    "highlights": [
      "Drive is my reading room, GitHub is closer to my ledger, and Markdown mirrors are what the agents read.",
      "Copilot could not read the shared instructions from a general chat; a project session attached to the local AI folder could.",
      "T3 pairing, Dell post-reboot reachability, Pi provider sign-in and a single AI status view remain unfinished."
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
    "summary": "A short note on a few weeks of building in public with AI tooling: a free local model in a small agent swarm, cloud agents for the heavier lifting, a shared handover folder, and dashboards to watch them work.",
    "body": [
      "I have spent the last few weeks building in public with AI tooling, and one lesson keeps repeating. The value is not in any one model. It is in the routing, the review, and keeping a human in the loop.",
      "On my own machines I now run a small swarm of coding agents. A free local model runs on my laptop GPU; in a trial run this weekend it generated tokens at 2.64 times the rate of my previous setup, with all 20 tool calls valid. Cloud agents take the heavier lifting, and a shared handover folder lets each one pick up where another left off.",
      "Around that I have built dashboards to watch them work, a set of Omarchy desktop plugins, and a growing collection of small projects on this site.",
      "What I am learning is less about prompting and more about engineering: benchmarks before defaults, tests before merges, and honest labels on anything unverified.",
      "I am always glad to compare notes with others building this way."
    ],
    "highlights": [
      "The local model ran at 2.64× the token rate of my previous setup in a weekend trial, with every tool call valid.",
      "Benchmarks before defaults, tests before merges, and honest labels on anything unverified."
    ],
    "links": [
      {
        "label": "sumoward/pi-legion-setup",
        "url": "https://github.com/sumoward/pi-legion-setup",
        "kind": "external"
      },
      {
        "label": "A Shared Space for My AIs",
        "url": "https://sumoward.github.io/blog/shared-space-for-my-ais-work-in-progress.html",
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
    "summary": "A heavy day of shipping on three fronts: fourteen merged PRs that turn the local Pi swarm into a scheduled, benchmarked harness; eight new 'egg, exactly.' targets with store and package release prep; and two small CLI utilities for agent transcripts and local MCP setups.",
    "body": [
      "Most of the last day went into turning pi-legion-setup from an experiment into something I can operate without babysitting. Across fourteen merged PRs the Legion swarm gained a Basalt benchmark harness, a fail-closed local-only mode with backend profile switching, and a VRAM scheduler with an observability dashboard. It also gained pinned versions with backup and restore scripts, opt-in Mistral API tiers with a daily spend cap, per-task timing and replay, and a CLI command router with a doctor check.",
      "Every piece was driven by real friction. Cutting backend churn and startup waste mattered more than adding another model. One caveat: the benchmark harness and its gate are merged, but the formal benchmark run is still to do. So far I have one trial run.",
      "In parallel, the 'egg, exactly.' side project grew into a full cross-platform set. New builds landed for VS Code, iOS, Wear OS, hands-free voice, a Slack and Discord chat bot, Raspberry Pi GPIO hardware, a Ruby gem and a Rust crate, all linked from egg-timer-site alongside shared privacy and support pages.",
      "I did not stop at prototypes. I also pushed through the release preparation: Play Store assets and SDK 36 builds for Android and Wear OS (fixing a Wear launch crash along the way), App Store metadata and privacy manifests, deliberate tagged publishing for PyPI, and standard wiki pages across ten repos.",
      "Two small tools came out of day-to-day annoyances. agent-transcripts searches Devin CLI and Claude Code transcripts and safely prunes sessions.db. devin-mcp-doctor checks local MCP OAuth state and plugin secrets before a broken integration wastes an evening.",
      "On the learning side, learn-ocaml shipped a MiniML interpreter with tests and CI, and learn-rust and learn-go picked up review fixes and real CI workflows."
    ],
    "highlights": [
      "pi-legion-setup: 14 merged PRs, from Basalt benchmarks and VRAM scheduling to spend caps and doctor checks.",
      "egg, exactly.: eight new targets, plus Play Store, App Store and PyPI release prep.",
      "Two agent utilities: agent-transcripts and devin-mcp-doctor.",
      "Still to do: the formal Basalt benchmark run."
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
      "Anthropic open-sourced a new programming language on 17 December and I could not resist. It is called Rattle. It looks like Rust, but every function can carry requires and ensures contracts, which state what must be true before a call and what the function guarantees afterwards. They are written in AnTT, Anthropic's own proof assistant. The compiler then proves those contracts hold all the way down to the bytes of the x86 executable. If AI models are going to write most of the code, Anthropic's argument goes, reading every line stops being a practical safety check, so the code should carry a machine-checked proof instead. I find that argument persuasive.",
      "I picked a use case where proof earns its keep: a bond settlement calculator. It works out accrued interest and dirty price (the clean price plus that accrued interest) in integer cents. The contracts say that the accrued amount stays between zero and the annual coupon, that it rises monotonically with days held, and that the dirty price is never below the clean price. Money arithmetic is exactly where I do not want a model, or me, quietly introducing an off-by-one. The floating-point yield maths stays in Python, partly because that is where it belongs and partly because Rattle's default proof tactic does not know Float.",
      "Then I hit the practicalities. Rattle is a research preview: not maintained, not security audited, and Anthropic says plainly not to use it in production. It supports x86-64 Linux only, without glibc. There is no package registry and the toolchain assumes a Bazel monorepo. Worst of all for a quick evening experiment, bootstrapping the compiler needs about 32 GiB of RAM and four to six hours on twelve cores. The machine I was working on has seven. My build script now preflights the hardware and refuses politely rather than swapping itself to death.",
      "The Python side is just as bare. There is no FFI and no embedding; foreign calls in Rattle are axioms with no covering theorem, which rather defeats the point of proving things. So the practical integration is the oldest one there is: Python starts the Rattle binary as a subprocess, sends it numbers over stdin, and reads the answer back. I built that wrapper with a tested Python fallback implementation, and the fallback labels itself as a fallback in its output rather than pretending the verified core ran. Seven tests pass against the Python side, including the sample I checked by hand: a thousand euro face value at 3.50 percent for ninety days accrues eight euro sixty-three.",
      "So where does that leave it? The Rattle core I wrote is a sketch, labelled unverified, because I have not yet been able to compile or prove it. I have scheduled the bootstrap overnight on my Legion laptop, which has the memory for it. If that works I will find out whether my contracts prove, or whether I have been writing plausible-looking nonsense in a language two days old. The code is up as my learn-rattle repository, sketch, fallback, tests and all. Creating the repo itself turned out to be the one step my tooling could not do for me, which felt like a fitting footnote.",
      "Would I use Rattle for real? Not yet, and Anthropic would tell me the same. But I think the direction is right. Tests check the cases I thought of; proofs cover the ones I did not. When a model writes the implementation and also writes the proof, and a machine checks the proof, my job changes from reading code to reviewing contracts. Contracts are short enough that I can do that properly. That is a future I would like to live in, even if tonight it needs 32 gigabytes and most of the night to compile."
    ],
    "highlights": [
      "Rattle is a research preview: unmaintained, unaudited, x86-64 Linux only, with no package registry.",
      "Bootstrapping the compiler needs about 32 GiB of RAM and 4 to 6 hours on 12 cores.",
      "My Rattle core is still an unverified sketch; the Python fallback passes seven tests and labels itself as a fallback."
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
    "summary": "Three recent David Heinemeier Hansson videos are the reason I am running Omarchy and building with agents: the Omarchy Quattro preview, the racetrack conversation with Tobi Lütke, and the five-hour Lex Fridman interview. All three are embedded here.",
    "body": [
      "There are a number of recent videos with David Heinemeier Hansson, DHH, and three in particular inspired me to take up both Omarchy and agents as seriously as I have. I am embedding all three here so I have them in one place, and so anyone wondering why I suddenly have opinions about terminal agents and tiling window managers can see where it came from.",
      "First, the Omarchy Quattro preview. Omarchy is DHH's opinionated Arch Linux setup, and watching him walk through it did something no amount of reading about Linux desktops had done: it made me want to install it that evening. A spare Dell laptop later, I have Omarchy running, my own plugins installed on it, and a growing list of small tools I have built for it. The appeal is not nostalgia and it is not minimalism for its own sake. It is a machine set up the way one person works, with the defaults chosen deliberately and the whole thing open to being changed.",
      "Second, the racetrack interview: David Senra talking to DHH and Shopify's Tobi Lütke, recorded while the pair were racing cars. It is about the future of software and the power of one person: what a single determined person with good tools can now build, and why the Web 2.0 era was the bootloader for the AI era. That framing landed with me. I have spent years inside large organisations where software moves at the speed of committees. Hearing two people who built enormous things argue that the leverage has shifted back towards the individual made my own evenings-and-weekends experiments feel less like a hobby and more like the main event.",
      "Third, the five-hour Lex Fridman interview. Yes, five hours. It covers the future of programming, AI, agentic engineering, vibe coding and Linux, and it is the one I keep coming back to in pieces. The parts about how DHH works with agents (terminal panes, child-like prompts, asking whether something is as simple as it can be, having another agent review the work) are now how my own Pi swarm on my Legion laptop is organised.",
      "I adopted his paradigms in phases: slim agent instructions, an agents panel, a trial of Herdr for the panes queued up, and a standing rule that a claimed completion is not a completion until I have verified it in the files and tests myself.",
      "That last point matters to me. None of this has made me trust agents more; it has made me structure the distrust better. My swarm runs local models where it can, spends pennies where it must, and every prompt has an acceptance gate. When the workers claimed a Whisper setup was done, the verification found type errors, a public bind address and cloud dependencies that were supposed to be gone. So it went back for fixing, which is exactly the loop these videos describe.",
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
      "Omarchy went from a video to a spare Dell on my desk, with my own plugins installed and validated on it.",
      "DHH's agent paradigms (slim instructions, terminal panes, simplicity follow-ups, cross-review) now structure my local Pi swarm, with a verification gate on every claimed completion."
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
    "summary": "My plan for January and February 2027: one AI tool a week, each given the same kind of task and a written keep-or-drop note, from Pi and Copilot through Codex, Antigravity, Claude Code, Devin and Muse.",
    "body": [
      "My league table and my budget rules lean on other people's benchmarks and price lists. In January and February I am going to test the tools properly myself: one tool a week, and the same benchmark task each time. That task is a real issue in one of my repos, with tests, and a written keep-or-drop note at the end.",
      "## January",
      "Week one is Pi. I will install it, use a cheap model, and fix one Omarchy plugin. It passes if the harness is understandable and there are no permission surprises.",
      "Week two is Copilot, Free or Pro, with Fusion. I will do an editor task in PyCharm or VS Code. The question is whether it is faster than Antigravity for small edits.",
      "Week three is Codex. I will take a cloud task from an issue to a PR. I want a reviewable diff, at a cost within the plan limits.",
      "Week four is the advanced side of Antigravity: skills, /learn, SSH gates and automation. It passes if I come away with one reusable skill.",
      "## February",
      "Week one is a month of Claude Code Pro. I will throw a hard multi-file refactor at it. The question is whether it is clearly better than my €0 to €20 stack.",
      "Week two is a Devin audit. I will run parallel managed Devins on the leftovers from my repo standardisation work. By the end I should know whether my Max usage is justified. If it is not, I downgrade.",
      "Week three goes deeper into Muse: tracker sync, credits and automations. It passes if I end up with one fewer list to maintain by hand.",
      "Week four is the review. I will write version two of the league table, cancel or downgrade the losers, and publish my results.",
      "## The rest of the year",
      "After that the routine is a re-test every quarter, a subscription audit every month, and no annual lock-ins. I will only look at Skydive and Gemini Agent when EEA access and pricing are clear."
    ],
    "highlights": [
      "One tool a week, the same task each time: a real repo issue, tests, and a written keep-or-drop note.",
      "January: Pi, Copilot with Fusion, Codex, advanced Antigravity. February: Claude Code Pro, a Devin audit, Muse, then the review.",
      "After that: quarterly re-tests, monthly subscription audits, no annual lock-ins."
    ],
    "links": []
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
    "summary": "A guide for the middle-aged married man with children who wants his admin done: turn on voice chat first, then the ten things I built with Muse that gave me time back, from a morning recap and a self-filing inbox to a pension tracker and a book bargain hunter, plus one bonus.",
    "body": [
      "I am a married man with children, a job, a house, and the usual mountain of family admin that comes with all three. I do not have spare evenings to become an AI hobbyist. I do not have spare weekends to reorganise my email, audit childcare bills, sort ten years of photos, or keep track of pensions I opened in jobs I left years ago.",
      "What I do have, as of recently, is a personal AI assistant called Muse. In a few days of using it properly I got through a backlog that had been sitting on me for months, and in some cases years.",
      "This is not a guide for programmers, although I happen to be one. It is a guide for the middle-aged family man who is the household's unpaid chief operating officer: bills, school emails, shopping lists, bookings, renewals, forms, photos, pensions, and the thousand small decisions that live in two people's heads and three message threads.",
      "Time is the important currency at this stage of life. Money matters, of course. But an hour back on a Tuesday evening is worth more than most things I could buy. So everything below is judged by one test: does it give me time back, or stop time leaking away?",
      "What follows is the one habit that matters most, then the top ten things I built or got done with Muse, plus one bonus: the tracker that keeps all the others honest. After that comes how I would start if I were beginning again, and how the approvals work, because handing an assistant access to your email and calendar should not be done lightly.",
      "## The real time saver: turn on voice chat and just talk",
      "If you read nothing else, read this part. The biggest change was not any single app. It was turning on voice chat with Muse and talking back and forth, out loud, like a conversation with a very capable member of staff who happens to live in my phone.",
      "Typing is the bottleneck for a busy parent. A proper brief takes minutes to type, needs two hands and a clear head, and by the time you have finished composing it a child needs something and the thought is gone. Talking takes seconds. I keep the voice chat on while I look through the apps I have created. As I see something I want changed, I say it. As another idea occurs to me, I say that too. I talk, Muse gets on with it, and I keep looking.",
      "That means several streams of work run at the same time. While one job is being built, I am reviewing another. Muse reports back, I answer in a sentence, and the work keeps moving. It is a stream of consciousness, captured and acted on, instead of evaporating the way thoughts do when you are making lunches and finding school shoes.",
      "My hands are rarely free and my attention comes in fragments: a few minutes here, ten minutes there. Voice fits into those fragments. I can delegate while walking, while tidying, while looking at the very thing I want changed. The instruction happens at the moment of the idea, which is the only moment I was ever going to give it.",
      "So turn voice chat on from day one, and talk to it the way you would talk to a person you trust with your admin. Everything on the list below got built faster because I was talking, not typing.",
      "## 1. A morning recap and a morning digest",
      "This is the one I would build first, and it is the one that quietly runs everything else.",
      "I get two things each morning. First, a recap of my day: what is on, what needs me, what I would otherwise discover too late. Second, a digest covering my standing watches, the things I have asked Muse to keep an eye on for me, batched into one email instead of a drip of notifications through the day.",
      "Why email as well as chat? Because I always check my email. That sounds trivial, but it is the whole trick. A brilliant system that reports somewhere I do not look is useless. I told Muse early on to report everything it watches for me in chat and by email. It remembered, and it does.",
      "The other trick is numbered lists. I asked for numbered bullet points so I can reply \"do number 3, forget number 5\" without writing an essay. When you are getting children out the door, that matters.",
      "Time saved is hard to count, but the recap replaces the low-level dread of \"am I forgetting something?\" with a single read over coffee. That dread is expensive. It follows you around all day.",
      "## 2. An inbox that files itself",
      "My inbox used to be one undifferentiated pile: bills, school mail, childcare mail, developer notifications, campaign mail, receipts, newsletters. Everything shouted at the same volume, which meant nothing did.",
      "I asked Muse to organise it, and it built filters and labels with me. Automated mail skips the inbox and files itself. School and childcare mail is labelled but stays visible. My wife's mail has its own label so I never miss it, bills are starred and checked daily, and one long-running campaign has a label so it stops colonising everything else.",
      "I also had an old secondary mailbox cleaned right down to an empty inbox, with rules so it stays that way. A couple of senders were deliberately skipped at my say-so. Nothing was deleted that I had not approved.",
      "If you do only one technical thing, do this. A family man's inbox is where admin goes to breed. Bills hide in there. Forms hide in there. Deadlines hide in there. Getting it labelled and filtered is like finally putting shelves in the garage.",
      "## 3. A grocery list built from how we actually shop",
      "For nearly three years, my wife and I ran our shopping through a WhatsApp chat. It worked, after a fashion, the way a junk drawer works.",
      "I exported that chat and gave it to Muse. It analysed what we buy. Bread, yoghurt, porridge and bananas were the most-mentioned staples, which will surprise no parent of small children. Then it turned the result into a proper grocery list app: our usual items ready to tap onto the list, grouped by supermarket aisle so the shop flows in one pass instead of zig-zagging, with a shopping mode for ticking things off in the store.",
      "This is a small thing that saves a small amount of time every single week, forever. Those are the best kind. It also ends the \"did we need yoghurt?\" text message, which I have sent and received roughly four hundred times.",
      "## 4. A household board: Do, Decide, Booked",
      "Family admin tends to live in two people's heads. One of us remembers the thing that needs deciding; the other remembers the thing that is booked; neither of us can find the message thread where we discussed it.",
      "So I built a shared household board organised as Do / Decide / Booked. Each item has an owner, tags and a deadline. Decisions can be answered yes, maybe or no, which is a surprisingly honest set of options for married life. It pulls in my calendar for the next ninety days each morning so booked things show up without anyone typing them twice.",
      "One caveat: sharing it properly with my wife inside the app is still being sorted out. That is fine. Even as a single list that I maintain and show her, it beats the message-thread archaeology we were doing before. Build the board first; the sharing can catch up.",
      "## 5. A childcare billing audit",
      "This one paid for itself in peace of mind alone.",
      "Childcare fees where I live involve a government subsidy with calculations that are hard to follow month to month. I had years of billing emails and a nagging feeling that I did not really understand whether the numbers added up.",
      "I asked Muse to archive the whole billing history and check it line by line. The table arithmetic was correct, with no duplicate or missing months, which is good news and worth knowing. But it also flagged several real disconnects I would never have spotted: a subsidy shortfall in one month, a cliff edge coming in January when the subsidy changes, an unexplained charge, a gap in how payments had been allocated, claimed hours running below booked hours, and deposit refunds I could not confirm.",
      "I am not going to pretend I then marched in and fixed all of it. I reviewed it, decided what was worth pursuing, and marked the rest done. That is the point. An audit turns a vague worry into a list of specific questions, and specific questions can be answered or consciously dropped. Vague worries just sit there charging rent.",
      "Any parent paying for childcare, a mortgage, insurance, or anything with a subsidy or a direct debit attached should do a version of this. You do not need to be an accountant. You need someone patient enough to read two hundred emails. That is exactly what an AI assistant is for.",
      "## 6. A pension tracker, built from my own email",
      "I have pensions from different stages of my working life: a current work pension, an older paid-up one, a preserved public-service pension, and one plan whose status I did not know.",
      "All of that information existed, scattered across years of email. I asked Muse to search my mail archive for everything pension-related and build me a private tracker: what each pension is, whether it is active or paid-up, a dated history log, contact details, and next actions. The unknown one is flagged to check, which is exactly where it should be: on a list, not in the back of my mind.",
      "Two deliberate choices are worth copying. First, no full policy numbers are stored in it. A tracker does not need them, and the less sensitive detail floating around, the better. Second, it gives no investment advice. It is a tracker, not an adviser. Knowing what you have and who to ring is the admin part, and the admin part is what was missing.",
      "Middle age is when pensions stop being abstract. Getting them into one place took an evening of Muse's time and almost none of mine.",
      "## 7. Gathering the family photos into one verified home",
      "Our family photos were scattered across three services, with overlapping copies, phone sync folders, and years of pictures sent through messaging apps. I wanted one verified home for them, duplicates removed, nothing lost, and eventually to close one of the services entirely.",
      "This is a long project and it is still in progress, so I will describe where it stands. Muse inventoried roughly twelve thousand items, deduplicated the messaging-app set by file hash so identical copies were only kept once, and uploads in verified batches. A dashboard tracks the inventory and the decisions. Our wedding photos are now deduplicated to one verified copy. Nothing is deleted anywhere without my explicit say-so. That rule was set at the start and has held throughout.",
      "Every family has this problem. The photos of your children are the most valuable files you own and, in most houses, the worst organised. The job is too big and too boring for a parent to do by hand, which is precisely why it never gets done. It is a perfect job to delegate, with one rule: verify first, delete later, and only when you say so.",
      "## 8. A study helper for the next generation",
      "I have a niece doing her Junior Cert and a nephew in first year of secondary school. I wanted to give my sister something more useful than generic homework help, so I built a study app covering the actual Irish Junior Cert curriculum: Irish, English, maths, Spanish, geography, history, science and other common subjects, with study plans broken down by topic and links to free, high-quality resources and videos. The content refreshes weekly.",
      "If your own children are approaching exams, or you have nieces and nephews who are, this is a lovely use of an assistant. It also shows the pattern. I did not ask for \"help with homework.\" I asked for a specific curriculum, specific subjects, study plans, and free resources. The more specific the brief, the better the result.",
      "## 9. A bill splitter that is actually fair",
      "A lighter one, but it earns its place. When a group goes out and one person has a salad while another has steak and wine, dividing by eight is not fair, and doing the maths on the back of a receipt at midnight is nobody's idea of a good time.",
      "I built a bill splitter: photograph the receipt, assign items to people from a saved roster of regulars, and it works out each person's share. The tip defaults to ten percent, with sensible options, and drops to zero if a service charge is already on the bill — a detail I insisted on, because double-tipping by accident is a tax on tired people.",
      "I also made it look like the Financial Times, salmon pink and clean type, because if I am going to build my own tools they may as well look the way I like. That is a small pleasure of this whole business: your tools can suit you.",
      "## 10. A bargain hunter for books, with rules",
      "I like books, my wife likes books, and I am value-conscious about them. I built a bargain hunter that searches second-hand and rare-book dealers for the things we want: in our case, Irish and early-State material for my wife, complete classical works at pocket-money prices, and true first-edition science fiction for me.",
      "The important part is the rules. Only complete full-length works count. No mini pocket selections, no excerpts, no abridged editions. English or Latin only. Results are ranked cheapest first, tagged used or new, and a monthly watch runs in the background.",
      "And it reports only. It never buys anything without my approval. It found the vintage books that became a present for my wife, and it has produced shortlists I can pick from when I choose. A watch that spends your money is not a watch; it is a liability. A watch that reports is a member of staff.",
      "## Bonus: a watches tracker, so nothing I delegated gets forgotten",
      "Once I had a morning digest, bill checks, book watches, price watches and reminders all running in the background, I hit a new problem: I could no longer remember everything I had asked Muse to keep an eye on. Delegating is easy. Keeping track of what you delegated is its own piece of admin.",
      "So I built a watches tracker: one dashboard showing every scheduled watch and automation running for me, what each one is for, when it runs, and how it reports back. It syncs against the real schedules each morning, so it stays truthful rather than drifting into a pretty list that no longer matches reality. An early version had wrong counts and duplicates, which I caught. A tracker you steer by has to be checked against the truth, or it is worse than useless.",
      "For a family man, the value is not the dashboard itself. It is that outstanding items stop living in my head. Each watch has a clear owner, me or Muse, and a due date or a run time. When something finishes or I close it, it comes off the list. When I ask \"what is outstanding?\", I get one answer instead of trying to reconstruct it from memory and message threads.",
      "If you delegate ten things to an assistant, you need one place that shows all ten. That is the difference between help and another pile of loose ends.",
      "## What I left off the list",
      "For the record, the ten and the bonus came from a longer list of about twenty substantial things built in a few days. The others are more technical (a multi-agent coding setup of my own, a public evidence archive for a local transport campaign I have been running, a study of cheap always-on computers) and they matter to me, but they are not where a busy parent should start. Start with the admin. The admin is where the time is leaking.",
      "## How I would start, if I were you",
      "First, do not try to do everything. Pick the one piece of admin that is currently charging you rent in the back of your mind. For most family men I know, it is one of these: the inbox, the bills, the photos, the pensions, the shopping, or the sheer number of things only you remember.",
      "Second, give it a proper brief. Not \"sort my email,\" but \"label bills and star them, label school mail but leave it in my inbox, file automated notifications away, and show me what you propose before you apply it.\" Specific beats vague every time. Tell it how you want to be reported to as well. Your preferences are part of the brief.",
      "Third, connect things gradually. Email and calendar first, because that is where family admin lives. Files next. You approve each connection, and you can see what you have granted. I granted extra access in stages, as particular jobs needed it, rather than all at once on day one.",
      "Fourth, set your standing rules early and say them out loud. Mine include: watches are report-only, never buy or book anything without my separate approval; nothing gets deleted without my say-so; secrets never go in chat; and when I say \"forget it\" or \"done,\" the matter is closed and does not get raised again. An assistant that remembers your rules is worth ten that merely follow instructions.",
      "Fifth, expect to correct it. I have corrected mine plenty: about how my name is pronounced, about lists coming back as numbered points, about an app that looked right but did not work when I tried to use it. The corrections stick. That is the difference between a tool and an assistant: an assistant learns how you work.",
      "## A word on approvals and safety",
      "Consequential actions ask first. Sending an email, making a payment, deleting files, publishing something: these come back to me for approval, often as a card I tap to allow. Routine things I have approved before can be allowed on a standing basis, so I am not clicking \"allow\" fifty times a day, but sending and paying still ask each time. That balance is right. I want speed on the trivial and a gate on the consequential.",
      "I also stage big jobs: prepare and verify first, then act on my word. Redact the documents, then show me, then publish. Fill in the forms, then show me, then submit. An assistant that works in stages is one you can trust with bigger things over time.",
      "And keep secrets out of it. Passwords, keys, and identity numbers belong in the proper secure places, entered by you directly, not pasted into a chat. A good assistant will tell you that itself. Mine does.",
      "## What it gave me back",
      "I am not going to claim a precise number of hours, because I did not stopwatch my old life. But I can tell you what changed.",
      "The inbox stopped being a threat. The bills get checked daily without me remembering to check them. The shopping list builds itself from our habits. The childcare numbers are understood instead of worried about. The pensions are in one place with next actions. The photos are on their way to one verified home. The day starts with a recap instead of a scramble.",
      "None of that is glamorous. All of it is time. And at this stage of life, with children growing faster than I can quite believe, time is the currency that matters. An hour not spent on admin is an hour at the table, on the floor with the kids, out for a walk with my wife, or simply asleep — which, fellow middle-aged family man, you will agree is not to be underestimated.",
      "Start with one job. Brief it properly. Set your rules. Let it report back in numbered lists you can answer in seconds. Then pick the next job.",
      "That is how the backlog gets done: not in a heroic weekend, but in the background, while you get on with being a husband and a father.",
      "All the tokens, all the time — but spent on the admin, so the evenings are mine."
    ],
    "highlights": [
      "Turn on voice chat and talk. That is the real time saver.",
      "Every build is judged by one test: does it give me time back, or stop time leaking away?",
      "Start small, connect gradually, and keep approvals on anything consequential: nothing bought, booked, sent or deleted without my say-so."
    ],
    "links": []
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
    "summary": "How I decide what to pay for in AI tooling: what I keep, what I try cheaply, what earns a one-month splurge, and what I am not buying yet, with budget tiers from €0 to €200.",
    "body": [
      "My rule for spending on AI tools has five parts: one personal agent, one Google suite, one cloud coding agent, one open harness, and only one frontier splurge at a time.",
      "What I keep. Muse, for automations, memory, trackers and follow-through. Google AI Pro with Antigravity, because I already pay for the storage and the Gemini access. And Devin, for whole tasks and PRs, although every month I review whether Max earns its $200 or whether Pro plus bursts is enough.",
      "What I try free or cheap. Pi on a real repo with a cheap model. Copilot Free or Pro for editor help and Fusion. Codex, if a ChatGPT plan is already in the house. OpenCode with its free models.",
      "What I pay extra for. One month of a frontier model when I have a hard multi-file job, which means Claude Code Max, or Copilot Pro+ for Fusion max. Then I drop back down.",
      "What I am not buying yet. A Mac for Skydive, which is gated in the EEA and metered by the hour. Every vendor's $100 to $200 tier at once. Annual plans, in a market that changes monthly.",
      "The budget tiers work out like this. At €0: Muse free, Pi, the Antigravity free quota and Copilot Free. At about €20: add one of Copilot Pro, Claude Pro or ChatGPT Plus. At about €50: add Copilot Pro+ or a second €20 tool. At €200: Devin Max or Claude Ultra, and not both by default.",
      "Each month every subscription gets the same test: what did it ship, what did it save, and would I notice if it vanished?"
    ],
    "highlights": [
      "One personal agent, one Google suite, one cloud coding agent, one open harness, one frontier splurge at a time.",
      "Each month I review whether Devin Max earns its $200.",
      "The monthly test: what did it ship, what did it save, would I notice if it vanished?"
    ],
    "links": [
      {
        "label": "The AI Tools League Table",
        "url": "https://sumoward.github.io/blog/ai-tools-league-table-best-best-value-and-super-budget.html",
        "kind": "external"
      }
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
    "summary": "I turned my Legion laptop into a multi-agent coding bench: Pi on Windows and WSL2, Kimi first with automatic failover to free local models, four tmux panes on isolated worktrees, audited safety gates, and a runner so Devin can dispatch tasks from the cloud.",
    "body": [
      "On my AI tools league table I ranked Pi as the one that does things differently: a minimal MIT-licensed harness where I bring whatever model or local server I want. I have now stopped treating it as a curiosity and turned my Lenovo Legion laptop into a multi-agent coding bench that I own.",
      "## Two environments, one GPU",
      "On Windows I run native Pi as my desktop chat interface, with Win+H voice typing, and a single Ollama server that keeps Qwen 3.5 9B, a small local model, warm in VRAM with a 30-minute keep-alive. Inside WSL2 Ubuntu, mirrored networking lets the Linux copy of Pi talk to that same Ollama server at localhost:11434. There is no duplicate 17 GB model download and no second server fighting over my RTX 5070 Ti.",
      "## Failover before cost",
      "The first problem I wanted to solve was cost without babysitting. I installed @erikenz/pi-model-fallback, after auditing all ten files of its source, and gave it a virtual default model called fallback/builder. It tries Moonshot's Kimi K3.1 Pro first. On a 429, quota, balance or overload error it puts Kimi on a 30-minute cooldown and falls back to local Qwen 3.8 27B, and then to Qwen 3.5 9B.",
      "I also added Antigravity ACP as an optional provider, so I can pull in Gemini 4 models when a task warrants them. My Moonshot key stays in a Windows user environment variable, forwarded through WSLENV and never written to disk in Linux.",
      "## Four panes and real worktrees",
      "Next I rebuilt the WSL tmux launcher as four panes in one session. Lead runs Kimi as a read-mostly planner and final reviewer. Worker1 builds on free local Qwen 3.5 9B. Worker2 reviews diffs and writes docs. Shell runs tests and lint.",
      "Dispatching a task creates a git checkpoint tag first. It then sets up isolated git worktrees under ~/code/.worktrees on fast Linux ext4, refusing /mnt/c. It also writes a readable .swarm/<task>.json state file that tracks the branch, the model, the status, the cumulative cost and a $0.50 Kimi budget cap.",
      "## Safety gates",
      "Before running any unattended agents I audited and installed @gotgenes/pi-permission-system and pi-advisor-flow, alongside my own damage-control, purpose-gate and tilldone extensions. Secrets (.env, ~/.ssh, auth.json, private keys), destructive shell commands, force-pushes, and any auto-merge or auto-push are hard-denied at the tool layer. Agents commit to isolated pi/<task> branches, and I approve every merge.",
      "## The test run",
      "The real test was a sample task: build a git repository summary CLI using only the Python standard library, with unit tests and README examples. Lead planned it on Kimi for $0.0038. Worker1 generated the CLI and the unittest suite on local Qwen 3.5 9B, using 28,769 tokens at no cost. Shell ran the tests and caught two classic small-model bugs: swapped shortlog columns and a relative script path.",
      "Then the failover gave me the best unscripted validation of the session. Mid-fix, Moonshot returned a real provider error. pi-model-fallback put Kimi into its 30-minute cooldown and routed the remaining six turns to local Qwen 3.8 27B, again at no cost. That run uncovered a third bug, in hot-file parsing, and brought all three tests to green in 0.11 seconds.",
      "Worker2 reviewed the diff and wrote the README examples, and Lead produced a merge recommendation with concrete catches to fix before release. Total spend was $0.0348 against the $0.50 cap, which I estimate at roughly 41% less than running Kimi end to end. It is one sample task, not a benchmark.",
      "## Letting other agents in",
      "Finally I bridged my other agents into the same engine. Any AI on Windows can drive the WSL swarm through one PowerShell wrapper, scripts/swarm.ps1. A private self-hosted GitHub Actions runner, running under WSL systemd, lets Devin trigger the swarm from the cloud by labelling a GitHub issue run-pi-swarm. No inbound firewall ports are open, and the work comes back as draft PRs.",
      "The lesson matches what I have been learning all week. Models are interchangeable. The harness, the state files, worktree isolation, failover rules and hard safety boundaries are what turn a chat box into a system I can trust."
    ],
    "highlights": [
      "Kimi first, with automatic failover to free local Qwen models after a 30-minute cooldown.",
      "Four tmux panes on isolated git worktrees, with checkpoint tags and a state file per task.",
      "A live mid-task failover on a real sample build: $0.0348 spent against a $0.50 cap.",
      "Secrets, destructive commands, auto-merge and auto-push are denied; I approve every merge."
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
    "summary": "My league table of AI coding agents and harnesses: the best, the best value, and the super-budget path I can get access to, with entry prices and gating for each.",
    "body": [
      "I do not need the top tier of everything. I need a suite I can get access to, a path of good value through useful tooling, and the odd tool that does things differently. Pi is a good example of the last.",
      "## Coding agents and harnesses, ranked",
      "The top three are in order of their score on the Artificial Analysis Coding Agent Index. Below that there is no single score, and the order is my own.",
      "1. GitHub Copilot Fusion (max). Top of the index at 60.1, at $4.13 a task. Copilot starts free, with Pro at $10; Fusion max needs Pro+ at $39 or Max at $100.",
      "2. Antigravity CLI with Gemini 4 Neon or Carbon. 58.6 on the index, with a strong Google ecosystem behind it. There is a free Hydrogen quota; Carbon and Neon come with Google AI Pro or Ultra.",
      "3. Claude Code with Fable 5.2 or Opus 5.5. 58.5 on the index, and the best at hard multi-file work. Pro is $20, Max $100 and Ultra $200. There is no free Claude Code.",
      "4. Devin Fusion and Devin Max. Whole tasks come back as PRs, and managed Devins run in parallel. Pro is $20 and Max is $200.",
      "5. Codex with GPT-6.2 Sol. The best value, at about $0.90 a task in one index. It is included in ChatGPT plans, with Plus at $20.",
      "6. Pi. A minimal MIT-licensed harness with four tools, where I bring any model. The harness is free; I pay for the model or API, or run one locally.",
      "7. Muse. A personal agent with automations, trackers and memory. There is a free tier; Power and Maximum are paid.",
      "8. Grok Build, OpenCode, Cline and Aider. The editor and open-source alternatives, with free tiers and paid plans from $8 to $10.",
      "## New computer-use agents",
      "OpenAI Skydive is the fenced-in one. It runs in ChatGPT on macOS, needs Pro or Business Premium, was initially not offered to Pro users in the EEA, the UK or Switzerland, meters its hours per week, and keeps its Fastest mode for the dearest tier. Google's Gemini Agent goes the other way, with delegation in the background, though it too started in a limited set of countries. In Ireland I will watch both. I do not need to buy a Mac or a top tier just for Skydive yet.",
      "## Super-budget, still easy",
      "The cheapest useful stack is Muse free, Pi with a cheap or local model, the Antigravity free quota, Copilot Free, Codex in a plan I already have, and OpenCode's free models. The trick is routing: a cheap model for routine work, and a frontier model only when the task earns it.",
      "## Sources and a caution",
      "Prices and benchmarks move fast, so check before paying. My sources are Artificial Analysis via AI Agents Info, 6 Dec 2026; Terminal-Bench 4.1 summaries, 1 Dec 2026; and vendor pricing from December 2026 round-ups. Benchmark cost per task is API cost, not subscription cost."
    ],
    "highlights": [
      "GitHub Copilot Fusion (max) tops the table at 60.1 on the Artificial Analysis Coding Agent Index.",
      "Codex with GPT-6.2 Sol is my best-value pick, at about $0.90 a task in one index.",
      "The trick on a budget is routing: a cheap model for routine work, a frontier model only when the task earns it."
    ],
    "links": []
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
    "summary": "A letter on what I have built with Muse, Antigravity and Devin: automations and tracker spaces, a redesigned GitHub Pages site and standardised repos, and the Dublin Bus ghost-buses archive, with the tips I would pass on.",
    "body": [
      "Dear Ahmed,",
      "I am writing this as a letter, not a launch announcement, because that is how it has felt: a few intense days of building, arguing with tools, fixing what they got wrong, and learning that the interesting part is rarely the model. It is the system I wrap around it.",
      "I have been using three agents heavily. Muse is my personal assistant and orchestrator. Antigravity works on my own Windows machine and in my editor. Devin is the autonomous software engineer I hand bounded coding jobs to. I have learned more from where each one fails than from any demo.",
      "Think of what follows as three tunings of the same instrument: same strings, very different music. The first is personal: automations, watches and tracker spaces that keep an eye on things so I do not have to. The second is public craft: my GitHub Pages site and roughly 150 repositories, and what happens when I try to bring order to that sprawl. The third is civic: a year of chasing Dublin Bus Route 14 ghost buses through Freedom of Information requests. Same tools, three kinds of work, and three different levels of trust.",
      "## 1. The first tuning: things I can now do, and how I stop them becoming noise",
      "Muse is the one I talk to all day. It has its own computer, it remembers context between conversations, and it can run scheduled work while I am doing something else. That last part changed my behaviour more than chat ever did.",
      "I now have watches running for rare-book bargains, for a leather jacket and boots in my size, for Dublin to Seville flights and hotels, for Friday music releases, for Omarchy plugin ideas nobody has built yet, for bills landing in my inbox, and for advanced guides to the very tools I am describing here. Each watch is report-only. It looks, it ranks, it emails me a copy because I always check email, and it buys nothing, books nothing and contacts nobody without my separate say-so. That boundary is the whole design. An agent that can spend or send on a schedule is a liability. One that can notice on a schedule is a superpower.",
      "The tracker spaces came from a simple embarrassment: I could no longer remember everything I had asked for. So I had Muse build me a dashboard with tabs for automations, outstanding items, configurations and AI credits, and a second tracker for the GitHub standardisation work, with mass-approve buttons that record my go-ahead. It is unglamorous, but it solves the real problem with agents, which is not capability. It is state. What is running? What is waiting on me? What did I approve? What is it costing? If I cannot answer those four questions at a glance, I do not have a system, I have a pile of chats.",
      "Antigravity plays a different role. It lives closer to my own machine, and I use it for work that needs local context: provisioning an Omarchy development VM, restructuring folders, running commands where my files are. Muse is better at long-running orchestration across email, calendar, Drive, GitHub and scheduled checks.",
      "Devin is the third flavour. I give it a repository and a well-scoped ticket, and it opens a pull request. It has shipped Chrome Web Store kits, privacy policies, CI workflows and README polish for me. Its code review also caught a real flaw in one of my Android release workflows: signing APKs with a fresh debug key on every run, which would have had published updates rejected. That is exactly the kind of boring, consequential catch I want from a reviewer.",
      "If you experiment, start smaller than I did: one watch, not ten, and make it report-only. Give every automation an explicit stop condition and a quiet mode, because an agent that messages you daily about nothing trains you to ignore it. Keep a tracker from day one, even if it is just a list, and put costs in it; credits and subscriptions are where enthusiasm quietly leaks money. Batch your approvals. I would sooner review ten decisions once than click Allow forty times.",
      "And keep the agents in their lanes. The moment I asked one tool to do another tool's job, a browser agent to drive my desktop or a coding agent to manage my inbox, I got friction. Orchestrator, local pair-programmer, autonomous ticket-taker: that division of labour is the experiment I would recommend you copy first.",
      "## 2. The second tuning: GitHub Pages, 150 repositories, and the discipline of a standard",
      "My GitHub had become a lab notebook with the pages stuck together: about 150 public repositories, language experiments, egg timers, Omarchy plugins, Chrome extensions, Android apps, hiring-test solutions, and a blog whose links were hash fragments that shared badly. So I had Muse audit the lot first, counting how many had real READMEs, licences, CI, wikis and screenshots, before changing anything. Audit before automation. The numbers were humbling, and they turned a vague feeling of mess into a work list I could finish.",
      "Then I set a standard and worked in passes: flagship repositories first, then the low-hanging fruit, then scaffolds for the empty future repositories, so a new idea starts life with a README, licence, contributing guide, security policy and wiki seeds instead of a blank page. I hit GitHub rate limits, staged the remaining work locally, and rebooked the finish rather than hammering the API. An agent that respects a 429 and resumes tomorrow beats one that gets your account throttled.",
      "I also learned to be careful with boilerplate. When a template code of conduct appeared in my repositories without my choosing its wording, I objected. Licence and conduct text are my decisions, not a default an agent should sprinkle at scale. Automation should amplify my judgement, not replace the parts of it I care about.",
      "The site itself got the same treatment. I redesigned sumoward.github.io and fixed the blog so every post is a real static page with proper metadata, an RSS feed and a sitemap. I changed the writing to first person singular, because it is my lab and my name on it. I featured the ghost-buses work prominently and pinned the six repositories that best represent what I do now: the ghost-buses archive, the Omarchy VM, the meeting HUD, the egg timer, the bill splitter and the text fixer.",
      "None of that is technically hard. All of it is the difference between a pile of repositories and a body of work a stranger can navigate. If you take one idea from this section, Ahmed, take that: curation is a feature, and agents are very good at the tedious half of it once you tell them what good looks like.",
      "## 3. The third tuning: ghost buses, or what agents are for when the stakes are public",
      "Route 14 is my bus route, and for about a year I have been pursuing the buses that appear on the real-time display and then never arrive: ghost buses. I filed Freedom of Information requests with the National Transport Authority, collected decision letters, schedules of records, performance workbooks and quarterly real-time accuracy audits, and pressed public representatives and the Information Commissioner for honest reporting.",
      "The figures I have cited publicly come from those released records: 6,656 complaints logged under \"Ghost Bus / No show bus\" in the year to February 2026, and Route 14 losing 6.49% of its scheduled kilometres in 2025 against a permitted limit of 2.0%. I wanted anyone to be able to recompute them rather than take my word for it.",
      "So I published the archive as a public repository, sumoward/dublin-ghost-buses, with a wiki and a GitHub Pages site in front of it. This is where the agents earned their keep and where I kept them on the shortest leash.",
      "They were excellent at collating scattered folders, deduplicating packs, spotting contradictions between decision letters and workbooks, and scanning everything for personal data before publication. That scan mattered, because the pack contained things that must never be public, and I redacted them and verified zero hits before anything shipped. But strategy, primary verification, redaction calls and every external letter stayed human-owned. My rule, which I wrote into the repo, is simple: use AI for collation and inconsistency-spotting, not for truth. In civic work, a fluent summary that is wrong is worse than no summary at all.",
      "So that is my answer, in the end, to what these tools are for. Muse notices and orchestrates. Antigravity works where my machine and my files are. Devin takes bounded engineering tickets and reviews like a pedant, which I mean as praise. I decide what is true, what is public, what gets bought and what gets sent.",
      "The automations give me back attention, the trackers give me back state, the standard gives my public work a shape, and the archive gives a year of frustration a form other people can build on. Try the small version: one report-only watch, one tracker, one standard applied to ten repositories, one pile of your own evidence made checkable. Then tell me where your agents surprised you. I suspect, as with mine, it will be in the failures first.",
      "Yours, Brian"
    ],
    "highlights": [
      "Muse orchestrates and watches, Antigravity works locally, Devin takes bounded coding tickets. Buying, booking and sending always need a separate go-ahead.",
      "Audit before automation, batch approvals, track credits and state, and respect rate limits.",
      "For civic data, agents collate, cross-reference and scan for personal data; verification, redaction and external claims stay human-owned."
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
    "id": "dublin-ghost-buses-foi-archive-and-omarchy-hardening",
    "timestamp": "2026-12-14 12:24 GMT",
    "isoDate": "2026-12-14T12:24:00Z",
    "title": "Publishing the Dublin Ghost Buses FOI Archive, Omarchy Hardening Merges, and Billing Self-Service Friction",
    "tagLabel": "Shipping · Civic Data & UX",
    "categories": [
      "shipping",
      "ux",
      "reflections"
    ],
    "summary": "I published sumoward/dublin-ghost-buses, a public, cloneable archive of my Freedom of Information requests to the NTA about Dublin Bus Route 14. I also merged four Omarchy plugin PRs and logged a billing gap in Devin.",
    "body": [
      "My biggest non-software release so far is live. sumoward/dublin-ghost-buses is a searchable, citable archive of five Freedom of Information requests to Ireland's National Transport Authority (NTA) about \"ghost buses\" on Dublin Bus Route 14.",
      "The repo holds the decision letters, schedules of records, performance workbooks, 11 quarterly RTPI accuracy audits (Q1 2023 to Q4 2025) and 32 email threads. It also has a Master Collated Dossier that flags 15 inconsistencies across the released records. The aim is that journalists, TDs and researchers can recompute every headline figure directly from the raw data.",
      "In the repo's AI-Lessons-Learned.md I wrote down where the agents helped and where my own judgement had to stay in charge. They were good at collating scattered folders, deduplicating packs, spotting contradictions between decision letters and workbooks, and scanning for personal data before publication. Strategy, primary verification, redaction calls and every external letter stayed with me. The rule is to use AI for collation and inconsistency-spotting, not for truth.",
      "Two smaller items. On the desktop side I merged four Omarchy plugin PRs. Three responded to Omarchy Marketplace review: removing a broad sudoers rule in omarchy-auto-update (#2), coordinating final primary writes under state_lock in omarchy-primary-mirror (#4), and persisting recovery records after interrupted syncs in omarchy-clipboard-guard (#4). The fourth was the new omarchy-profile-lock-guard (#1).",
      "I also logged a fresh piece of Devin friction. Devin still cannot handle its own billing: cancelling, changing plans or profiles, and updating payment methods cannot be done through Devin itself."
    ],
    "highlights": [
      "sumoward/dublin-ghost-buses is public: 5 FOI case files, 11 quarterly audits, 32 email threads and a 15-point inconsistency dossier.",
      "Agents collate, cross-reference and scan for personal data; verification, redaction and external claims stay with me.",
      "Four Omarchy plugin PRs merged, and one Devin billing gap logged."
    ],
    "links": [
      {
        "label": "Dublin Ghost Buses Archive",
        "url": "https://github.com/sumoward/dublin-ghost-buses",
        "kind": "repo"
      },
      {
        "label": "FOI AI Lessons Learned",
        "url": "https://github.com/sumoward/dublin-ghost-buses/blob/main/AI-Lessons-Learned.md",
        "kind": "wiki"
      },
      {
        "label": "omarchy-auto-update PR #2",
        "url": "https://github.com/sumoward/omarchy-auto-update/pull/2",
        "kind": "repo"
      },
      {
        "label": "omarchy-primary-mirror PR #4",
        "url": "https://github.com/sumoward/omarchy-primary-mirror/pull/4",
        "kind": "repo"
      },
      {
        "label": "omarchy-clipboard-guard PR #4",
        "url": "https://github.com/sumoward/omarchy-clipboard-guard/pull/4",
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
    "id": "omarchy-profile-lock-guard-plugin",
    "timestamp": "2026-12-14 10:10 GMT",
    "isoDate": "2026-12-14T10:10:00Z",
    "title": "Shipping Omarchy Profile Lock Guard for Stale Chromium SingletonLock Recovery",
    "tagLabel": "Shipping · Omarchy Plugin",
    "categories": [
      "shipping"
    ],
    "summary": "omarchy-profile-lock-guard is a new Omarchy Quattro plugin for a quiet failure: after a hostname change or a VM clone, a stale SingletonLock stops Chromium and Electron apps from starting. The plugin catches the stale lock and offers a one-click unlock.",
    "body": [
      "Change a machine's hostname, or clone a VM, and Chromium can stop launching. The profile still holds a SingletonLock from before, the browser exits with code 21, and nothing tells you why. The problem is described in omacom/omarchy#22352, and I built omarchy-profile-lock-guard to solve it.",
      "The plugin is a bar widget and a background watcher on top of a Python 3 CLI that uses only the standard library. It scans Chromium, Electron and Flatpak profile directories without following symlinks. It checks whether the SingletonSocket is still alive with a non-blocking AF_UNIX connect, and it blocks accidental unlocks on NFS, CIFS and SSHFS mounts.",
      "When it finds a stale lock it sends a notification with an Unlock action. The widget offers Unlock per profile, Unlock All and Scan, and an unlock either removes the lock or atomically repoints it. After recovery the plugin resets any failed omarchy-browser-prewarm.service units.",
      "There are 17 unit and static-validation tests, covering hyphenated hostnames, live sockets, network filesystems, notification action callbacks and systemd unit ownership. Before starting I also confirmed that omarchy-meeting-hud's use of bar.shell.serviceFor() is unaffected on Omarchy 4.5 and 4.6."
    ],
    "highlights": [
      "A stale SingletonLock after a hostname change or VM clone is detected and unlocked in one click.",
      "Safe by design: no symlink following, socket liveness checks, and no unlocking on network mounts.",
      "17 unit and static-validation tests."
    ],
    "links": [
      {
        "label": "Profile Lock Guard PR #1",
        "url": "https://github.com/sumoward/omarchy-profile-lock-guard/pull/1",
        "kind": "repo"
      },
      {
        "label": "Upstream Discussion #22352",
        "url": "https://github.com/omacom/omarchy/discussions/22352",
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
    "id": "upstream-omarchy-plugin-fixes-plume-calendar-nexthop",
    "timestamp": "2026-12-14 10:08 GMT",
    "isoDate": "2026-12-14T10:08:00Z",
    "title": "Upstream Omarchy Plugin PRs: OmaPlume, Calendar for Omarchy, and NextHop",
    "tagLabel": "Open Source · Omarchy Plugins",
    "categories": [
      "shipping"
    ],
    "summary": "I opened three upstream PRs for Omarchy shell plugins: one stops OmaPlume repainting the whole screen while idle, one makes Calendar for Omarchy's popup anchoring configurable, and one recovers hung NextHop daemons.",
    "body": [
      "I audited four open issues on other people's Omarchy plugins. Two were already fixed upstream with the issue left open. Two were not, and NextHop had a further unfixed issue. Each of the three unfixed bugs now has a pull request.",
      "OmaPlume (qempexe/omarchy-plume #5, fixing #4) was repainting full-screen software canvases while the screen was idle. I gated pointer tracking and overlay loading on whether an effect is active, added Paint.needsDraw and static-halo skipping so an idle screen stops repainting, and hid empty PanelWindows from the compositor. All five test suites pass.",
      "Calendar for Omarchy (crmne/omarchy-calendar #38, fixing #31) had centerOnBar: true hardcoded on its KeyboardPanel, so the popup could not anchor under the icon when the bar is placed off-centre. I replaced it with a boolean setting, default true, across manifest.json, Panel.qml, SettingsView.qml and the README, and verified it across five time zones.",
      "NextHop (x3me/omarchy-nexthop #23, fixing #22) could hang with its leader process left as a zombie. I added a monotonic MainLoopWatchdog, taught authorized_to_retire to identify a zombie Python leader by exact pid_start match, and made it escalate from SIGTERM to SIGKILL once per pid. All 591 tests pass.",
      "The two issues that needed nothing from me were SirJul1337/omarchy-lock-explorer #100, fixed in v2.1.0, and x3me/omarchy-nexthop #17, fixed in v0.2.72. Both fixes are on upstream main."
    ],
    "highlights": [
      "qempexe/omarchy-plume#5: no more idle full-screen repaints.",
      "crmne/omarchy-calendar#38: configurable popup anchoring.",
      "x3me/omarchy-nexthop#23: hung zombie-leader daemons recover.",
      "Two other issues were already fixed on upstream main."
    ],
    "links": [
      {
        "label": "omarchy-plume PR #5",
        "url": "https://github.com/qempexe/omarchy-plume/pull/5",
        "kind": "repo"
      },
      {
        "label": "omarchy-calendar PR #38",
        "url": "https://github.com/crmne/omarchy-calendar/pull/38",
        "kind": "repo"
      },
      {
        "label": "omarchy-nexthop PR #23",
        "url": "https://github.com/x3me/omarchy-nexthop/pull/23",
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
    "id": "nordic-slate-redesign-and-upstream-oss-prs",
    "timestamp": "2026-12-14 00:24 GMT",
    "isoDate": "2026-12-14T00:24:00Z",
    "title": "Nordic Slate Site Redesign, Accessibility Audit, and Upstream PRs to Spoor & dgm-eval",
    "tagLabel": "Shipping · UX & Open Source",
    "categories": [
      "shipping",
      "ux"
    ],
    "summary": "I redesigned sumoward.github.io around a Nordic Slate palette, with an accessibility pass and a more usable project catalogue, and opened upstream PRs to seb-fousse/spoor and layer6ai-labs/dgm-eval.",
    "body": [
      "I gave sumoward.github.io a visual and usability overhaul in PR #13. The site now uses a Nordic Slate palette in light and dark modes, verified against WCAG AA/AAA contrast, and keeps its Newsreader, Inter and JetBrains Mono typography.",
      "The clearest single result is the brand mark in dark mode, where contrast went from 1.93:1 to 7.4:1. I also added borders on non-text controls, global :focus-visible rings, reduced-motion support and proper aria-pressed semantics on toggles. A pre-paint theme script removes the flash before dark mode loads.",
      "The exploration catalogue is easier to use. Filter chips show project counts. Tech tags are clickable, match exactly, and sync to the URL query string (?filter, ?tag, ?q). Pressing / jumps to search, with Esc and a clear control. A Compact/Detailed density toggle persists between visits, the nav underlines the section in view, and the scrollable mobile nav bar is back. I also moved the site and this Build Log to a consistent first-person singular voice.",
      "Outside the site I opened two upstream PRs. In seb-fousse/spoor (#182) I batched SQLite field-value reads, so listThings and listLogEntries make two constant queries where they used to make one per record; 524 core and 344 desktop tests pass. In layer6ai-labs/dgm-eval (#17) I fixed a crash when resizing non-square images in the SwAV, SimCLR and MAE transforms.",
      "On the Omarchy side I kept iterating on FMI single-station polar weather radar support, and its CI, in wesleygrimes/omastorm (#217)."
    ],
    "highlights": [
      "Merged the Nordic Slate redesign in sumoward.github.io#13; brand-mark contrast in dark mode went from 1.93:1 to 7.4:1.",
      "Opened seb-fousse/spoor#182 and layer6ai-labs/dgm-eval#17.",
      "Still iterating on wesleygrimes/omastorm#217."
    ],
    "links": [
      {
        "label": "Site Redesign PR #13",
        "url": "https://github.com/sumoward/sumoward.github.io/pull/13",
        "kind": "repo"
      },
      {
        "label": "spoor PR #182",
        "url": "https://github.com/seb-fousse/spoor/pull/182",
        "kind": "repo"
      },
      {
        "label": "dgm-eval PR #17",
        "url": "https://github.com/layer6ai-labs/dgm-eval/pull/17",
        "kind": "repo"
      },
      {
        "label": "omastorm PR #217",
        "url": "https://github.com/wesleygrimes/omastorm/pull/217",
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
    "id": "requiem-of-everything-expanded-requiems-and-proposal",
    "timestamp": "2026-12-14 00:01 GMT",
    "isoDate": "2026-12-14T00:01:00Z",
    "title": "Contributing to Requiem of Everything: Expanded Requiem Repertoire & Liturgy/Theology Proposal",
    "tagLabel": "Open Source · Classical Music",
    "categories": [
      "shipping"
    ],
    "summary": "I added four composers and nine Requiems to thisnamewasnottaken/requiem-of-everything, and opened an upstream proposal for a liturgy and theology guide, a Mozart deep dive, Irish composers, and Latin and Irish Gaelic locales.",
    "body": [
      "Despite its title, Requiem of Everything is a broad interactive guide to Western classical music. When I audited it, it held only six Requiems and a brief glossary entry.",
      "I forked the repo and prepared a clean data PR. It adds four major Requiem composers (Michael Haydn, Luigi Cherubini, Gabriel Fauré and Maurice Duruflé) and nine canonical Requiems. The project has two front ends, the React app (V1) and a static rebuild (V2), and five locales. The additions cover all of them, including the composer life arcs that V2 displays.",
      "That brings the catalogue to 55 composers and 205 works. Lint, type-check, 213 Vitest unit tests, the strict i18n check and the V2 life and nationality validators all pass.",
      "The PR is not on the upstream repo. Creating a cross-fork PR returned HTTP 404, so I staged it on my fork as sumoward/requiem-of-everything#1 and linked it from upstream issue #97.",
      "In the same issue I proposed four further additions: a guide to the Latin Requiem liturgy and its Catholic theology, a deep dive on Mozart's Requiem, the missing Irish composers (Field, Stanford, O'Carolan and Boyle), and Latin and Irish Gaelic locales."
    ],
    "highlights": [
      "Four composers and nine Requiems added across V1, V2 and five locales.",
      "All checks pass, including 213 Vitest unit tests.",
      "Staged on my fork and linked from upstream issue #97, because cross-fork PR creation returned HTTP 404."
    ],
    "links": [
      {
        "label": "Fork PR #1",
        "url": "https://github.com/sumoward/requiem-of-everything/pull/1",
        "kind": "repo"
      },
      {
        "label": "Upstream Issue #97",
        "url": "https://github.com/thisnamewasnottaken/requiem-of-everything/issues/97",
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
    "id": "automations-dynamic-workflows-and-devin-tooling",
    "timestamp": "2026-12-13 23:15 GMT",
    "isoDate": "2026-12-13T23:15:00Z",
    "title": "Automations Take Over: 109 Public Repos, Dynamic Workflows, and Building Devin Tooling",
    "tagLabel": "Shipping · Automations",
    "categories": [
      "shipping",
      "workflow"
    ],
    "summary": "In one evening my lab went from 98 to 109 public repositories. Most of that came from Devin Automations and Dynamic Workflows running in parallel, and very little from me prompting one thread at a time.",
    "body": [
      "At 17:25 this evening I had 98 public repos. By 23:15 GMT I had 109, and 141 in total.",
      "I was not typing any faster. What changed is that I moved from single interactive threads to scheduled automations and multi-session workflows, which scout for opportunities, scaffold repos and open PRs in parallel.",
      "Two automations did most of the work. A Dynamic Workflow that watches for Omarchy plugin opportunities produced four new desktop plugins (clipboard guard, display modes, auto-update and primary mirror) along with two upstream PRs. A second automation, which looks for things worth building around Devin, pushed three tools: devin-media-mcp, omarchy-devin-hud and devin-db-prune.",
      "I also shipped cloud-consolidator for cloud storage migration, enabled GitHub Sponsors across the lab through sumoward/.github, and merged more than 20 maintenance PRs that added CI workflows, Dependabot configs, release pipelines and README badges.",
      "Today is also the day I am starting this Build Log, so that new builds, upstream contributions and what I learn from them are written down as they happen."
    ],
    "highlights": [
      "Eleven new public repositories between 17:25 and 23:15 GMT.",
      "Four Omarchy plugins and two upstream PRs from a single Dynamic Workflow.",
      "This Build Log starts today."
    ],
    "links": [
      {
        "label": "omarchy-devin-hud",
        "url": "https://github.com/sumoward/omarchy-devin-hud",
        "kind": "repo"
      },
      {
        "label": "devin-media-mcp",
        "url": "https://github.com/sumoward/devin-media-mcp",
        "kind": "repo"
      },
      {
        "label": "devin-db-prune",
        "url": "https://github.com/sumoward/devin-db-prune",
        "kind": "repo"
      },
      {
        "label": "cloud-consolidator",
        "url": "https://github.com/sumoward/cloud-consolidator",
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
    "id": "mid-flight-reflections-bots-pricing-and-tracking-threads",
    "timestamp": "2026-12-13 17:30 GMT",
    "isoDate": "2026-12-13T17:30:00Z",
    "title": "Mid-Flight Reflections: Bots, Pricing Tiers, and Keeping Track Across Threads",
    "tagLabel": "Reflections · UX & Friction",
    "categories": [
      "reflections",
      "ux",
      "workflow"
    ],
    "summary": "Product feedback for the Devin team after a week of heavy use: what works well, where keeping track of many sessions breaks down, and the pricing gap around Bots.",
    "body": [
      "After a week of running dozens of threads in parallel, the bottleneck is no longer writing code. It is knowing where everything stands. When I hit a quota pause, or come back to something later, it is too easy to start a fresh chat when I should be resuming the original. Session tags filter the sidebar, but what I want is to group threads into projects or folders that I can see in the interface.",
      "I like persistent Bots a great deal. I use one, Paul, constantly as a general-purpose hub, and I suspect I am underusing the feature by not splitting Bots across areas of expertise. I would like to know what good practice looks like there.",
      "Pricing has a gap. For an individual, Bots are only available on Max at $200 a month; the alternative is Teams at $80 a month plus on-demand usage. A mid-tier individual plan that included Bots would be a welcome middle ground.",
      "One small thing done well: when I was closing a lot of open tabs in the browser interface, Devin showed a quiet hint that I could close them all at once. Touches like that add up when I am in the tool all day."
    ],
    "highlights": [
      "Feature wish: project or folder grouping for sessions, beyond sidebar tag filters.",
      "Pricing wish: a mid-tier individual plan that includes persistent Bots.",
      "Open question: when to specialise several Bots and when to keep one all-purpose Bot."
    ],
    "links": [
      {
        "label": "GitHub Profile (@sumoward)",
        "url": "https://github.com/sumoward",
        "kind": "repo"
      },
      {
        "label": "Grocery List AI Lessons",
        "url": "https://github.com/sumoward/grocery-list-android/wiki/AI-Lessons-Learned",
        "kind": "wiki"
      },
      {
        "label": "Site AI Lessons Learned",
        "url": "https://github.com/sumoward/sumoward.github.io/wiki/AI-Lessons-Learned",
        "kind": "wiki"
      }
    ]
  },
  {
    "id": "crossing-surfaces-chrome-omarchy-android-and-permissions",
    "timestamp": "2026-12-12 16:00 GMT",
    "isoDate": "2026-12-12T16:00:00Z",
    "title": "Crossing Surfaces: Chrome Extensions, Omarchy Rust+QML Plugins, and Permission Friction",
    "tagLabel": "Shipping · UX & Friction",
    "categories": [
      "shipping",
      "ux"
    ],
    "summary": "Two days of building across Chrome extensions, Omarchy desktop plugins, Android apps and language labs, and the two places where Devin slowed me down: permission prompts and the lack of an Android app.",
    "body": [
      "With coding agents beside me I can move between completely different stacks in the same afternoon. Over the last couple of days I shipped five new Chrome Manifest V3 extensions, each ready for store submission: byok-text-fixer, ai-quota-dashboard, selpop, fitlimit and key-promoter-web. With the egg timer extension that makes six.",
      "On the Linux desktop I built four Omarchy Quattro plugins in Rust and QML: a meeting HUD, a kids' routine board, a phonics spelling bee and a Pomodoro timer. Native Android apps for the bill splitter, the grocery list and the egg timer are under way in their own repos, and I added guided language showcases in C, C++ and Elixir. Every showcase repo pairs working code with a wiki and an AI Lessons Learned page.",
      "On my laptop Devin is powerful, especially alongside the other tools I enjoy using there, Muse and Antigravity. Two things got in the way.",
      "The first is permissions. The stricter modes stop to ask so often, particularly in PowerShell work, that I end up relying on the bypass permissions setting quite a bit.",
      "The second is mobile. There is no native Devin Android app, and I miss one. At the laptop the work moves quickly. Away from the desk, on my phone, I am stranded."
    ],
    "highlights": [
      "Six Chrome MV3 extensions, four Omarchy Quattro plugins, and guided learn-c, learn-cpp and learn-elixir repos.",
      "Friction: stricter permission modes prompt too often, which pushes me towards bypass permissions.",
      "Top mobile request: a native Devin Android app."
    ],
    "links": [
      {
        "label": "BYOK Text Fixer AI Lessons",
        "url": "https://github.com/sumoward/byok-text-fixer/wiki/AI-Lessons-Learned",
        "kind": "wiki"
      },
      {
        "label": "Meeting HUD AI Lessons",
        "url": "https://github.com/sumoward/omarchy-meeting-hud/wiki/AI-Lessons-Learned",
        "kind": "wiki"
      },
      {
        "label": "BillSplit AI Lessons",
        "url": "https://github.com/sumoward/bill-splitter/wiki/AI-Lessons-Learned",
        "kind": "wiki"
      },
      {
        "label": "Egg Timer Chrome AI Lessons",
        "url": "https://github.com/sumoward/egg-timer-chrome/wiki/AI-Lessons-Learned",
        "kind": "wiki"
      }
    ]
  },
  {
    "id": "setting-up-the-bench-voice-threads-and-paul",
    "timestamp": "2026-12-10 18:00 GMT",
    "isoDate": "2026-12-10T18:00:00Z",
    "title": "Setting Up the Bench: Voice Interaction, Multi-Threaded Work, and One Persistent Bot",
    "tagLabel": "Workflow & Agents · Origin",
    "categories": [
      "workflow",
      "reflections"
    ],
    "summary": "How this public learning lab started: one curious developer, a set of AI agents, and a plan to build many small things instead of one big one.",
    "body": [
      "I started this GitHub account as an open play area. I wanted to see what happens when one curious developer works alongside modern AI agents, in public.",
      "I did not want to bet everything on one big app. The plan was to modernise my old repositories, work through more than 60 programming languages one small repo at a time, and build small, free, privacy-respecting tools across desktop, phone and browser.",
      "Three things about Devin stood out straight away. I can talk to it, so I think out loud and steer the work without stopping to type. Several sessions run at once, so independent tasks move forward together and none of them waits on another. And I keep one persistent bot, Paul, as a general-purpose hub.",
      "Two more things mattered beyond the code. Connecting Google Docs and Drive meant I could draft emails and package documents in the same place as the software. Being able to configure and run things on my own laptop tied the cloud sessions back to the machine I use every day.",
      "I also set the rules for the lab at the start. Everything is free and local-first, with no ads and no tracking, and the showcase repos carry a public AI Lessons Learned wiki."
    ],
    "highlights": [
      "Voice and parallel sessions changed how I work from the first day.",
      "Started here: modernised legacy repos, the multi-platform egg timer suite, and the learn-* language repos (now more than 60).",
      "Lab principles: free, local-first, zero ads, zero tracking, and public AI Lessons Learned wikis."
    ],
    "links": [
      {
        "label": "Omarchy Dev VM AI Lessons",
        "url": "https://github.com/sumoward/omarchy-dev-vm/wiki/AI-Lessons-Learned",
        "kind": "wiki"
      },
      {
        "label": "Egg Timer Chrome",
        "url": "https://github.com/sumoward/egg-timer-chrome",
        "kind": "repo"
      },
      {
        "label": "All Public Repos",
        "url": "https://github.com/sumoward?tab=repositories",
        "kind": "repo"
      }
    ]
  }
];
