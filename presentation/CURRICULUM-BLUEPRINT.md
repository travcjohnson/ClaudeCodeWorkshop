# Claude Code Workshop: Complete Curriculum Blueprint

**Author:** Travis Johnson
**Date:** February 5, 2026
**Target Audience:** PMs, entrepreneurs, marketers, ops professionals, ambitious knowledge workers
**Estimated Duration:** 5-6 hours (core), 2-3 hours (electives)

---

## 1. PHILOSOPHY & POSITIONING

### How This Course Differs

**CC4E** (Claude Code for Everyone) teaches Claude Code to non-technical users through a coffee shop scenario. **CC4PMs** teaches it to product managers through a SaaS company scenario. Both are outstanding courses -- and both are narrowly scoped.

Travis's **Claude Code Workshop** occupies a different position entirely:

**The Workshop is a "World-Changer" -- not a "Tool-Teacher."**

CC4E and CC4PMs teach you how to use Claude Code. This Workshop teaches you how Claude Code changes *your specific work*. The distinction matters enormously.

The core pedagogical insight from Travis: *"People don't care how AI can change the world until their world is changed by AI."* This means the course cannot succeed by simply demonstrating features. It must create a personal epiphany -- the moment when a participant processes THEIR OWN messy data, synthesizes THEIR OWN research, and gets back something that makes them say "holy shit."

### The Three Pillars

1. **Borrowed Architecture:** Take the proven interactive teaching system from CC4E/CC4PMs (CLAUDE.md scripts, STOP/CHECK protocol, slash commands, progressive capability ladder) -- this is brilliantly engineered and should not be reinvented.

2. **Broadened Relevance:** Replace the single-role scenario (coffee shop manager, PM at SaaS company) with a scenario that resonates across ALL professional roles. Use knowledge-work-plugins as the compass for "where else this applies" sections.

3. **Personal Breakthrough Design:** Engineer the course so that by Module 3, every student is working with THEIR OWN data and creating artifacts that matter to THEIR actual job. The fictional scenario is scaffolding -- the real destination is personal application.

### Positioning Statement

> "Claude Code Workshop: From terminal intimidation to personal AI transformation in one sitting. The hands-on workshop that creates your first 'holy shit' moment with AI -- then shows you how to replicate it every day."

---

## 2. THE ONBOARDING PROBLEM

### Terminal/IDE/Installation Decision

This is the single most critical decision for student success. If people can't get set up, nothing else matters.

#### Recommended Approach: Three Tiers with Graceful Fallbacks

**Tier 1 (Recommended Default): Claude Code in the Terminal + VS Code/Cursor as Visual Companion**

- Terminal: The system's default terminal (Terminal.app on Mac, Windows Terminal on Windows)
- Visual editor: VS Code or Cursor (open side-by-side with terminal)
- This mirrors CC4E/CC4PMs' proven "dual-pane" approach
- Why this wins: Most professionals already have VS Code. Terminal is universal. No extra installation.

**Tier 2 (Low-Friction Alternative): Claude Code Extension in VS Code/Cursor**

- For students who freeze at a standalone terminal window
- The VS Code integrated terminal feels less intimidating because it is nested inside a familiar GUI
- Trade-off: Slightly more constrained, but the psychological safety is worth it for certain students

**Tier 3 (Corporate Lockdown Escape Hatch): Ghostty**

- For students on locked-down work devices where they can't install VS Code or Cursor
- Ghostty is a standalone terminal that is lightweight and cross-platform (Mac + Windows)
- Trade-off: No visual companion for file viewing -- students see only the terminal
- Mitigation: Teach students to use `open [filename]` to view files in their system's default text editor

#### Installation Sequence (Module 0)

The installation module must be website-hosted (not inside Claude Code, since you can't use Claude Code to install Claude Code). This mirrors CC4E's Module 0 approach.

**Step 1: Subscription Check**
- Verify Claude Pro or Max subscription (required)
- Provide clear instructions for subscribing if they haven't
- Show screenshot of what the subscription page looks like
- Call out: "You need Claude Pro ($20/month) or Claude Max ($100/month). The free tier does not include Claude Code access."

**Step 2: Installation**
- Platform-specific instructions (macOS, Windows, Linux)
- Screenshot for every step
- Common error messages and how to fix them
- "If you see this error, do X" troubleshooting section
- Video walkthrough embedded (keep under 3 minutes)

**Step 3: First Launch Verification**
- Type `claude` and press Enter
- Verify you see the Claude Code interface
- Type "Hello, are you working?" and confirm you get a response
- Screenshot of what success looks like

**Step 4: Visual Editor Setup**
- Instructions for opening VS Code/Cursor alongside terminal
- The "split screen" setup demonstration
- For corporate-locked students: Ghostty installation as fallback

**Step 5: Course Material Download**
- `curl` command to download course materials (mirrors CC4E pattern)
- Verify extraction worked
- Navigate to course directory
- Type `/start-1-1` to begin

#### Key Design Decision: Pre-Workshop Email Sequence

**Strong Recommendation:** Send a pre-workshop email 48 hours before the live session that walks students through Module 0. This way, on workshop day, everyone arrives already installed and verified. Students who hit problems have 48 hours to troubleshoot (with a help channel -- Discord or Slack).

This is the single highest-ROI investment for workshop success.

---

## 3. COMPLETE MODULE STRUCTURE

### Module 0: Setup (Pre-Workshop, Website-Hosted)

| Lesson | Title | Time | Student Creates |
|--------|-------|------|----------------|
| 0.1 | What is Claude Code? | 5 min | Nothing (reading) |
| 0.2 | Subscription & Installation | 15 min | Working Claude Code installation |
| 0.3 | Visual Editor Setup | 10 min | Dual-pane workspace |
| 0.4 | Download & First Launch | 5 min | Course materials + verified `/start-1-1` |

**Total: ~35 minutes (done before workshop day)**

---

### Module 1: Foundations -- "Your First Hour"
*Fictional Scenario: Velocity Partners (see Section 4)*

| Lesson | Title | Time | Student Creates | Key Capability |
|--------|-------|------|----------------|----------------|
| 1.1 | Welcome & Orientation | 8 min | Nothing (but sees website open via Claude) | Terminal comfort, mental model |
| 1.2 | Exploring Your New World | 15 min | Visual workspace configured | File navigation, @ mentions, dual-pane workflow |
| 1.3 | Your First Real Tasks | 25 min | Meeting summary, research synthesis, communication draft | Single-file processing, prompt patterns, output quality |
| 1.4 | Commands & Power Moves | 15 min | Keyboard shortcuts mastered, cost tracking understood | /commands, Escape key, context window, model selection |
| 1.5 | The Clone Army (Agents) | 20 min | Parallel analysis report across 8+ files | Parallel processing, when to use agents vs. conversation |
| 1.6 | Your Advisory Board (Sub-agents) | 15 min | Multi-perspective review of a deliverable | Custom sub-agents, role-based analysis |
| 1.7 | Memory That Sticks (CLAUDE.md) | 15 min | Personal CLAUDE.md with preferences and context | Persistent memory, project context, session continuity |
| 1.8 | The Bridge -- Your Work, Your Data | 20 min | Personal artifact using student's OWN data | **THE EPIPHANY MOMENT** (see Section 5) |

**Module 1 Total: ~133 minutes (~2.2 hours)**

---

### Module 2: Professional Workflows -- "Your Unfair Advantage"
*Continues Velocity Partners scenario + personal application*

| Lesson | Title | Time | Student Creates | Key Capability |
|--------|-------|------|----------------|----------------|
| 2.1 | Document Mastery | 30 min | Complete professional document (PRD, proposal, brief, strategy memo) | Templates + context + Socratic questioning + multiple variants |
| 2.2 | Data That Speaks | 30 min | Data analysis with insights, visualizations, and recommendations | CSV/spreadsheet analysis, statistical reasoning, scenario modeling |
| 2.3 | Strategy & Frameworks | 25 min | Strategic analysis using established frameworks | Framework application, devil's advocate, multi-agent debate |
| 2.4 | Web Research & Synthesis | 20 min | Research brief synthesizing 5+ web sources | Web search, source synthesis, citation management |

**Module 2 Total: ~105 minutes (~1.75 hours)**

---

### Module 3: Build Something Real -- "Vibe Coding"
*Students build a personal tool or website*

| Lesson | Title | Time | Student Creates | Key Capability |
|--------|-------|------|----------------|----------------|
| 3.1 | The Vibe Coding Mindset | 10 min | Project idea defined | Planning interview, requirements thinking |
| 3.2 | Plan Before You Build | 20 min | Detailed project plan | Iterative planning, scope management |
| 3.3 | Build & Iterate | 40 min | Working application | Screenshot-based iteration, debugging, version control |
| 3.4 | Go Live | 15 min | Deployed app with real URL | GitHub + Vercel deployment |

**Module 3 Total: ~85 minutes (~1.4 hours)**

---

### Module 4: Your AI-Powered Future -- "The Permanent Upgrade"
*Alpha content + long-term personal AI strategy*

| Lesson | Title | Time | Student Creates | Key Capability |
|--------|-------|------|----------------|----------------|
| 4.1 | Opus 4.6 & What's New | 10 min | /insights report generated | 1M context window, agent teams, /insights |
| 4.2 | Plugins & Skills | 15 min | Installed and used a knowledge-work plugin | Plugin ecosystem, customization |
| 4.3 | Your Personal AI System | 20 min | Personal CLAUDE.md + workflow plan for their specific role | Long-term AI strategy, personal productivity system |
| 4.4 | Graduation & What's Next | 10 min | "Trophy" -- deployed app URL or completed portfolio | Celebration, community, continued learning |

**Module 4 Total: ~55 minutes (~0.9 hours)**

---

### GRAND TOTAL

| Module | Duration | Focus |
|--------|----------|-------|
| Module 0 (Pre-work) | 35 min | Setup & installation |
| Module 1 | 133 min | Foundations + first epiphany |
| Module 2 | 105 min | Professional workflows |
| Module 3 | 85 min | Vibe coding |
| Module 4 | 55 min | Alpha content + future |
| **Total** | **~6.8 hours** | |

**For a half-day workshop (3-4 hours):** Run Modules 1 + 2 (3.95 hours). Module 3 and 4 become "take-home" content.

**For a full-day workshop (6-7 hours):** Run all four modules with breaks.

**For self-paced online:** All four modules, done across multiple sessions.

---

## 4. THE SCENARIO DESIGN

### Why Not Coffee Shop or SaaS PM?

Both are excellent scenarios -- for their specific audiences. But Travis's audience is broader: PMs AND entrepreneurs AND marketers AND ops people AND ambitious professionals.

The scenario needs to be:
1. **Universally relatable** -- everyone can see themselves in it
2. **Rich enough for complex exercises** -- messy data, competing priorities, real deliverables
3. **Emotionally engaging** -- stakes that feel real
4. **Multi-disciplinary** -- touches strategy, marketing, data, operations, communication

### The Scenario: Velocity Partners -- A Consulting Firm in Crisis

**You have just been hired as Chief of Staff at Velocity Partners**, a growing consulting firm with 85 employees. The founder, Maya Chen, brought you on because the firm is at a critical inflection point:

**The Situation:**
- Velocity Partners advises mid-size companies on growth strategy, operations, and digital transformation
- The firm grew from 20 to 85 people in 18 months -- too fast
- The previous Chief of Staff left abruptly, leaving behind a disaster of disorganized files, incomplete projects, and frustrated clients
- You inherit: messy meeting notes, scattered client data, half-written proposals, inconsistent processes, a team survey revealing serious morale issues, and a board meeting in 3 weeks

**The Stakes:**
- 3 major client proposals are overdue
- Team satisfaction scores are the lowest they've ever been
- A competitor just poached two senior consultants
- The board wants a clear turnaround plan
- Maya is counting on YOU to bring order to chaos

**Why This Scenario Works for Everyone:**

| Student's Real Role | What They Relate To |
|---------------------|---------------------|
| PM | Product strategy, stakeholder management, data analysis |
| Entrepreneur | Growing pains, wearing multiple hats, resource constraints |
| Marketer | Proposals, competitive analysis, brand positioning |
| Ops Professional | Process design, team management, organizational efficiency |
| Sales | Client proposals, competitive intelligence, pipeline management |
| Consultant | Literally their job -- client deliverables, frameworks, presentations |
| Any Knowledge Worker | Meeting notes, communication, data synthesis, document creation |

**The Inherited Chaos (Course Materials):**

```
company-context/
  COMPANY.md              -- Velocity Partners overview, mission, team structure
  CLIENTS.md              -- Client portfolio, active engagements, satisfaction scores
  COMPETITORS.md          -- Competitive landscape analysis
  TEAM.md                 -- Team roster, org chart, satisfaction survey results
  FINANCIALS.md           -- Revenue, pipeline, burn rate, growth projections

inherited-chaos/
  meeting-notes/          -- 10 messy meeting transcripts from various client and team meetings
  client-data/            -- CSV files with client satisfaction, revenue, engagement metrics
  proposals/              -- 3 half-written client proposals in various states of completion
  team-survey/            -- 85 survey responses about morale, workload, leadership
  competitor-intel/       -- 5 competitor research files
  previous-cos-notes.md   -- Cryptic handoff notes from previous Chief of Staff
  email-threads/          -- 8 important email threads needing responses

templates/
  proposal-template.md    -- Standard client proposal structure
  board-update-template.md -- Board meeting presentation format
  strategy-memo-template.md -- Internal strategy document format
```

**The Narrative Arc Across Modules:**

| Module | Story Beat | Emotional Arc |
|--------|-----------|---------------|
| 1.1-1.2 | You arrive on your first day. Explore the chaos you inherited. | Overwhelm -> "Okay, I can see everything" |
| 1.3 | Process your first meeting notes, synthesize team survey. | "Wait, this is actually useful" |
| 1.4-1.5 | Process ALL meeting notes in parallel. Cross-reference client data with satisfaction scores. | "This would have taken me days" |
| 1.6 | Get feedback on your turnaround plan from a CFO, a team lead, and a client perspective. | "I'm seeing blind spots I missed" |
| 1.7 | Set up CLAUDE.md so Claude remembers Velocity Partners context permanently. | "Now it knows MY company" |
| 1.8 | **THE BRIDGE**: Apply these skills to YOUR real data. | "Holy shit -- MY work just changed" |
| 2.1 | Write the overdue client proposal using company context + templates. | "I just did in 30 minutes what takes me 3 hours" |
| 2.2 | Analyze client data to find the revenue leak. Build the board presentation data. | "I can see the story in the data" |
| 2.3 | Apply strategy frameworks to the turnaround plan. Devil's advocate stress-test. | "My thinking is sharper than it's ever been" |
| 2.4 | Research the competitor who poached your people. Build a competitive response. | "I have intelligence I never could have gathered alone" |
| 3.x | Build a client dashboard, an internal wiki, or a personal tool. | "I just BUILT something real" |
| 4.x | Set up your permanent AI-powered workflow. | "My work will never be the same" |

---

## 5. THE "EPIPHANY ENGINE"

### The Core Problem

Most AI courses demonstrate capabilities with pre-made data. Students think "that's cool" and then go back to their normal workflow on Monday. The insight never transfers.

Travis's insight is correct: the epiphany must be PERSONAL. The course must create the moment where the student processes THEIR OWN data and gets back something that changes their actual work.

### The Architecture: Three Epiphany Moments

**Epiphany 1: "It Understood My Mess" (Module 1.3)**

In the scenario, students process messy meeting notes and get back a clean, structured summary with action items. This is the first taste -- but it's still fictional data.

The key: immediately after the exercise, the STOP point says:

> "That was our fictional meeting notes. Now think about YOUR last messy meeting. Do you have notes from a real meeting sitting in a file somewhere? If so, try this: drop those notes into this folder and ask me to summarize them the same way. If not, no worries -- we'll keep going."

This is a "soft bridge" -- optional, no pressure, but the invitation is planted.

**Epiphany 2: "It Did In Seconds What Takes Me Hours" (Module 1.5 - Agents)**

Processing 10+ files in parallel is always the jaw-dropper. The scenario has students analyze all 10 meeting transcripts simultaneously. Then:

> "You just processed 10 documents simultaneously. Imagine your real inbox -- the 15 research reports you've been meaning to read, the 20 customer feedback emails sitting unprocessed, the 8 vendor proposals you need to compare. What's YOUR version of this pile?"

Another soft bridge. Some students will try it right here. Those who do will have the epiphany.

**Epiphany 3: "My World Just Changed" (Module 1.8 - The Bridge)**

This is the DESIGNED epiphany moment. Module 1.8 is entirely dedicated to personal application.

**The Bridge Lesson Structure:**

```
Step 1: PAUSE THE SCENARIO
"We're going to step out of Velocity Partners for a moment. You've now
learned file processing, parallel agents, multi-perspective analysis,
and persistent memory. These skills aren't just for our fictional company
-- they're for YOUR work."

Step 2: THE INVENTORY
"Think about your actual job right now. What's the pile of stuff you've
been meaning to get to? Here are some examples from people like you:

FOR PMs: Unprocessed user research transcripts, feature requests to
  synthesize, competitor releases to analyze
FOR ENTREPRENEURS: Market research to compile, investor pitch to refine,
  customer feedback to organize
FOR MARKETERS: Campaign performance data to analyze, competitor content
  to audit, content briefs to write
FOR OPS: Process documentation to create, vendor comparisons to make,
  team feedback to synthesize
FOR SALES: Call notes to process, pipeline data to analyze, competitive
  battlecards to build

What's YOUR pile?"

Step 3: THE PERSONAL ASSIGNMENT
"Here's what I want you to do: Pick ONE real thing from your work.
It could be:
- A folder of files you need to process
- A spreadsheet you need to analyze
- A document you need to write
- A research task you need to complete

Drop it into a new folder, and let's do it together. I'll use everything
you just learned to help you with YOUR actual work."

Step 4: GUIDED PERSONAL APPLICATION
Claude guides the student through processing their own data using the
techniques from Modules 1.1-1.7. The teaching script adapts based on
what the student brings.

Step 5: REFLECTION
"You just used Claude Code on YOUR real work. How do you feel about
what just happened?"
```

### Why Three Epiphany Moments?

Not everyone will bring their own data for Epiphany 3. Some are in a classroom setting. Some don't have files handy. Some are skeptical and want to stay in the safe zone of the scenario.

By planting soft bridges at Epiphany 1 and 2, students who are ready can break through early. Epiphany 3 is the formal, structured invitation for everyone else. And even students who don't bring their own data for Epiphany 3 will at least have the FRAMEWORK for doing it later -- which is why Module 4.3 ("Your Personal AI System") exists as a final reinforcement.

### The "Where Else This Applies" Engine

After EVERY lesson (borrowed from CC4E's pattern), include a "Where Else This Applies" section. But instead of generic examples, use role-specific examples drawn from the knowledge-work-plugins use cases:

| Capability Learned | PM Example | Sales Example | Marketing Example | Entrepreneur Example | Ops Example |
|-------------------|------------|---------------|-------------------|---------------------|-------------|
| File processing | Synthesize user research | Process call notes | Audit competitor content | Organize market research | Create process docs |
| Parallel agents | Analyze 20 support tickets | Research 10 prospects | Audit 15 landing pages | Compare 8 vendors | Review 12 vendor contracts |
| Sub-agents | Engineer/Exec/Researcher review | Prospect/champion/blocker analysis | Brand/SEO/conversion review | Investor/customer/advisor perspectives | Finance/legal/operations review |
| CLAUDE.md | Product context, personas, strategy | Quota, product, competitors | Brand voice, audience, guidelines | Company mission, market, metrics | Process library, team structure |
| Data analysis | Funnel analysis, A/B tests | Pipeline health, forecast | Campaign performance, attribution | Unit economics, runway | SLA tracking, efficiency metrics |
| Document creation | PRDs, roadmaps, stakeholder updates | Proposals, battlecards, follow-ups | Content briefs, campaign plans | Pitch decks, business plans | SOPs, playbooks, training docs |
| Web research | Competitive analysis, market trends | Prospect research, industry intel | SEO audit, trend analysis | Market sizing, competitor landscape | Vendor evaluation, best practices |

---

## 6. ASSET STRATEGY

### The Two-Track Approach

**Track A: Provided Scenario Assets (Modules 1-2)**

Students download a zip file (mirroring the CC4E/CC4PMs pattern) containing the complete Velocity Partners scenario. This includes:

- Company context files (markdown)
- Inherited chaos files (meeting notes, proposals, competitor research -- all markdown)
- CSV data files (client data, survey responses, financials)
- Templates (proposal, strategy memo, board update)
- Lesson module CLAUDE.md teaching scripts
- .claude/ directory with slash commands and agent definitions

**Distribution:** GitHub Releases (same pattern as CC4PMs). Students run a curl command from Module 0.4 to download and extract.

**Track B: Personal Data Integration (Module 1.8+)**

Students bring their own data. The course teaches them to:

1. Create a new folder inside the course directory (e.g., `my-work/`)
2. Drop their files in (meeting notes, spreadsheets, documents, whatever)
3. Use the techniques they learned on their own data
4. Build a personal CLAUDE.md that captures their role, context, and preferences

### The "Bring One File" Assignment

**Strong Recommendation:** In the pre-workshop email, include this instruction:

> "Before the workshop, find ONE file from your real work that you'd like AI to help with. It could be meeting notes, a spreadsheet, a research document, a proposal draft -- anything. Save it somewhere you can access during the workshop. Don't worry about what it is -- we'll work with whatever you bring."

This is low-pressure, highly personal, and sets up The Bridge lesson perfectly.

### Asset Lifecycle

```
Module 0:   Download course materials (scenario assets)
Module 1.1-1.7:  Work with scenario assets exclusively
Module 1.8: "The Bridge" -- student introduces their own data
Module 2.x: Mix of scenario exercises + personal application
Module 3.x: Student builds their own thing (fully personal)
Module 4.x: Student designs their permanent AI workflow (fully personal)
```

The course progressively shifts from 100% provided data to 100% personal data. By the end, students are entirely self-sufficient.

---

## 7. THE BRIDGE ARCHITECTURE

### How the Course Connects to Long-Term Personal AI Use

The risk with any workshop is that students leave energized and then never open the tool again. The Bridge Architecture ensures the workshop creates PERMANENT behavior change.

**Layer 1: The Personal CLAUDE.md (Module 1.7 + 4.3)**

Students create a CLAUDE.md file that captures:
- Their role and responsibilities
- Their company/organization context
- Their communication preferences
- Their recurring tasks and workflows
- Their templates and standards

This becomes their "AI profile" -- every future Claude Code session starts with this context. It's the single most important artifact they create.

**Layer 2: The Workflow Map (Module 4.3)**

Students complete a structured exercise mapping their weekly workflows to Claude Code capabilities:

```
WEEKLY WORKFLOW AUDIT

Monday:
- [ ] Process weekend emails/messages → File processing + synthesis
- [ ] Team standup prep → Meeting prep with context
- [ ] Review dashboards → Data analysis

Tuesday:
- [ ] Client/stakeholder meetings → Meeting prep + follow-up notes
- [ ] Research tasks → Web research + synthesis

Wednesday:
- [ ] Document creation → Templates + CLAUDE.md context
- [ ] Data analysis → CSV processing + visualization

Thursday:
- [ ] Strategy work → Framework application + multi-perspective review
- [ ] Proposal/deliverable creation → Parallel drafts + sub-agent review

Friday:
- [ ] Weekly reporting → Data synthesis + communication drafts
- [ ] Planning next week → Task prioritization + research
```

Students leave with a concrete plan for integrating Claude Code into their actual Monday.

**Layer 3: The Plugin Ecosystem (Module 4.2)**

Introduce students to the knowledge-work-plugins repository and show them how to install plugins for their specific role. This is the "breadcrumb trail" that leads to long-term deepening:

- PM? Install the product-management plugin.
- Sales? Install the sales plugin.
- Marketing? Install the marketing plugin.
- Finance? Install the finance plugin.
- Everyone? Install the productivity plugin.

These plugins give students pre-built workflows they can use immediately, which prevents the "now what?" feeling after the workshop.

**Layer 4: The /insights Command (Module 4.1)**

Teach students to run `/insights` after their first week of real usage. The HTML report shows them:
- What's working well
- Where they're hitting friction
- Personalized suggestions for improvement

This creates a built-in "coaching" mechanism that keeps students improving after the workshop ends.

**Layer 5: Community + Newsletter Bridge**

The final module directs students to:
- A community channel (Discord/Slack) where they can share wins and ask questions
- A newsletter with weekly "power move" tips
- The knowledge-work-plugins GitHub repo for ongoing plugin discovery
- Travis's own content for continued learning

---

## 8. KEY TRADE-OFF DECISIONS

### Decision 1: Live Workshop vs. Self-Paced vs. Hybrid

| Option | Pros | Cons |
|--------|------|------|
| **Live workshop only** | Energy, real-time troubleshooting, group epiphany moments, networking | Scheduling constraints, time pressure, can't pause |
| **Self-paced only** | Flexible, students go at own speed, scales infinitely | No energy, easy to abandon, no troubleshooting help |
| **Hybrid (RECOMMENDED)** | Best of both: live energy + self-paced depth | More complex to design |

**Recommended Hybrid Structure:**
- Pre-workshop: Module 0 (self-paced, 35 min)
- Live session: Modules 1 + 2 (3.5-4 hours with breaks)
- Take-home: Modules 3 + 4 (self-paced, 2.5 hours)
- Follow-up live session (optional): Module 3 "show and tell" where students demo what they built

### Decision 2: Single Scenario vs. Role-Specific Tracks

| Option | Pros | Cons |
|--------|------|------|
| **Single scenario for everyone** (Velocity Partners) | Simpler to build, everyone on same page, group exercises work | Some students won't fully relate |
| **Role-specific tracks** (PM track, Sales track, etc.) | Maximum personal relevance | Massive scope increase, group exercises don't work, maintenance nightmare |
| **Single scenario + role bridges (RECOMMENDED)** | Best of both: shared experience + personal connection | Requires good "where else" sections |

**Recommendation:** Single scenario (Velocity Partners) with role-specific "Where Else This Applies" sections after every lesson. The Bridge lesson (1.8) ensures personal relevance regardless of role.

### Decision 3: How Much Vibe Coding?

| Option | Pros | Cons |
|--------|------|------|
| **Full vibe coding module** (like CC4E/CC4PMs Module 2) | "I built something!" moment is powerful, deployment is trophy | 85+ minutes, not everyone wants to code, can feel irrelevant to non-builders |
| **Abbreviated vibe coding** (just the builder, skip GitHub/deploy) | Faster, still shows the magic | Loses the "send the URL to a friend" moment |
| **Full module but optional (RECOMMENDED)** | Everyone gets the option, nobody's forced | Need clear messaging that it's optional |

**Recommendation:** Include full vibe coding module (Module 3) but make it explicitly optional. In a live workshop, run it as a "choose your own adventure" -- students can either do the vibe coding module OR spend that time doing a deeper personal data exercise. This respects the PMs and operators who don't care about building apps.

### Decision 4: Editor Recommendation

| Option | Pros | Cons |
|--------|------|------|
| **VS Code (default)** | Most widely installed, free, great extensions | Can feel technical |
| **Cursor** | AI-native, less intimidating UI | Requires separate install, paid for full features |
| **Ghostty** | Lightweight, works on locked-down machines | Terminal-only, no visual file browsing |
| **Multi-option with clear default (RECOMMENDED)** | Accommodates everyone | Slightly more setup documentation |

**Recommendation:** Default to VS Code with Cursor as "if you want something fancier." Ghostty is the fallback for corporate-locked machines. Teach the dual-pane setup (terminal on left, file explorer on right) as the primary workflow. This mirrors what CC4E and CC4PMs both discovered works best.

### Decision 5: Subscription Handling

| Option | Pros | Cons |
|--------|------|------|
| **Require Pro/Max before workshop** | Everyone ready on day 1, no delays | Barrier to entry, some may not subscribe |
| **Start with free tier, upgrade mid-course** | Lower barrier | Free tier doesn't include Claude Code access |
| **Provide workshop access codes** | Zero friction | Cost, logistics, Anthropic may not support this |
| **Require Pro subscription as prerequisite (RECOMMENDED)** | Clear, honest, ensures access | Must communicate clearly in marketing |

**Recommendation:** Require Claude Pro ($20/month) or Claude Max as a prerequisite. In workshop marketing, be explicit: "You'll need a Claude Pro subscription ($20/month). Think of it as the cost of the most powerful AI tool you'll ever use." Include subscription instructions in the pre-workshop email with Module 0.

### Decision 6: How to Handle the Corporate Device Problem

| Option | Pros | Cons |
|--------|------|------|
| **"Use your personal laptop"** | Simplest, no restrictions | Some people only have work devices |
| **"Ask IT for permissions"** | Respects corporate policies | Unreliable, slow, may be denied |
| **Provide detailed IT request template** | Proactive, professional | Still depends on IT approval |
| **Multi-pronged approach (RECOMMENDED)** | Catches everyone | More documentation |

**Recommendation:** In the pre-workshop email, include:
1. Default: "Use your personal laptop if you have one"
2. Alternative: "If you must use a work device, here's an email template to send your IT department requesting Claude Code installation permissions. Send it NOW -- IT departments take time."
3. Fallback: "If your IT department denies the request, you can install Ghostty (a standalone terminal) which doesn't require admin privileges on most systems."
4. Last resort: "Pair with another participant during the workshop"

---

## 9. ALPHA CONTENT INTEGRATION

### Opus 4.6 (Just Released -- February 5, 2026)

**Where it fits:** Module 4.1 -- "Opus 4.6 & What's New"

Key talking points to weave into the course:

1. **1 Million Token Context Window** -- This is the headline feature. In Module 4.1, demonstrate what this means practically: "You can now feed Claude your entire project repository, all your meeting notes for the quarter, or a 400-page report -- and it will hold ALL of it in context at once." Show this by having students @ mention a large collection of files.

2. **Agent Teams** -- Opus 4.6 introduces "agent teams" where multiple agents can coordinate on larger tasks. Tie this back to the agents lesson (1.5): "Remember when you ran 10 parallel agents? Opus 4.6 takes this further -- agents can now split complex projects into coordinated sub-tasks automatically."

3. **Microsoft Office Integration** -- Opus 4.6 integrates with PowerPoint and Excel. For the Workshop audience (PMs, professionals), this is massive: "Claude can now read your PowerPoint layouts and generate slides that match your company's template. It can process unstructured data in Excel." Demo this if time allows.

4. **Improved Reasoning** -- Opus 4.6 is better at knowing when to think deeply vs. answer quickly. Weave this into the general teaching: "Notice how Claude sometimes pauses to think longer on complex questions? That's its reasoning engine deciding this needs deeper analysis."

**Early Integration (Modules 1-2):**

Don't wait until Module 4 to mention Opus 4.6. Drop breadcrumbs throughout:
- Module 1.1: "You're using Opus 4.6 right now -- Anthropic's most powerful model. It just launched with a 1 million token context window."
- Module 1.5 (Agents): "The agent teams in Opus 4.6 make this even more powerful -- we'll explore that in Module 4."
- Module 2.2 (Data): "Opus 4.6's reasoning engine is what makes this data analysis so sharp -- it knows when to think deeper."

### /insights Command

**Where it fits:** Module 4.1

This is a perfect "graduation gift" moment:

> "Before you leave today, let's see how you've been using Claude Code. Type `/insights` and let it generate your first usage report."

The /insights command generates an HTML report at `~/.claude/usage-data/report.html` that shows:
- What's working well in their workflow
- Where they're hitting friction
- Personalized suggestions ("You should try making a skill for X")

For a workshop, the insights will be limited (they've only been using it for a few hours), but it:
1. Teaches them the command exists
2. Shows them what the report looks like
3. Creates a reason to come back in a week: "Run /insights again after your first week of real usage and see how your patterns evolve."

### Latest Claude Code Features (February 2026)

**Plugins & Skills System:**
- Module 4.2 teaches students to browse and install plugins from the knowledge-work-plugins marketplace
- Demo: `claude plugin marketplace add anthropics/knowledge-work-plugins` then install a role-specific plugin
- Show how skills auto-activate when relevant context is detected

**Claude in Chrome (Beta):**
- Brief mention in Module 4.1: "Claude Code can now control your browser directly through the Chrome extension. This means it can fill out forms, navigate websites, and interact with web-based tools on your behalf."
- Don't deep-dive -- this is alpha and may confuse non-technical users. Just plant the seed.

**Task Management (TaskCreate/TaskUpdate):**
- Integrated naturally throughout the course as Claude manages lesson progress
- In Module 4.1, explicitly show students how Claude tracks tasks: "Notice how I've been tracking our progress through the lesson? You can use this same system for your real projects."

**PDF Reading:**
- Demo in Module 2.4 (Web Research): "I can now read PDFs directly -- no more copy-pasting text out of reports."
- Practical: Have students @ mention a PDF in their research exercise

---

## 10. DETAILED LESSON DESIGN: MODULE 1.8 "THE BRIDGE"

This is the most important lesson in the entire course. It's where fictional learning becomes personal transformation. Here is the full teaching script outline:

### Module 1.8: The Bridge -- Your Work, Your Data

**Teaching Script**

---

**STEP 1: PAUSE AND REFLECT (2 minutes)**

Say: "We're going to do something different now. For the last two hours, you've been working at Velocity Partners -- processing their meeting notes, analyzing their data, getting multi-perspective feedback on their problems.

But here's the thing: Velocity Partners isn't real. YOUR work is.

Everything you just learned -- file processing, parallel agents, sub-agent advisory boards, persistent memory -- those aren't Velocity Partners skills. They're YOUR skills now.

So let's use them."

STOP: Ready to apply this to your real work?

---

**STEP 2: THE INVENTORY (3 minutes)**

Say: "Think about your actual job right now. What's the pile of stuff you've been putting off? The messy notes you haven't organized? The data you haven't analyzed? The document you've been dreading?

Here are some ideas from people in roles like yours:"

[Display role-specific examples from the table in Section 5]

Say: "What's YOUR pile? Tell me about one thing from your real work that you'd want AI help with."

STOP: Wait for student to describe their real work challenge.

CHECK: Listen for what they describe. Categorize it mentally:
- File processing task? -> Guide them through the 1.3 pattern
- Parallel analysis? -> Guide them through the 1.5 pattern
- Multi-perspective review? -> Guide them through the 1.6 pattern
- Document creation? -> Save for Module 2.1
- Data analysis? -> Save for Module 2.2
- "I don't have anything" -> Offer a universal exercise (see below)

---

**STEP 3: THE PERSONAL EXERCISE (12 minutes)**

If student brought a file:

Say: "Perfect. Let's do this. Drop your file into a new folder -- you can create one called 'my-work/' right here. Then tell me what you want me to help with."

ACTION: Guide the student through processing their real file using the techniques from Modules 1.1-1.7. Adapt the approach to their data type.

If student didn't bring a file:

Say: "No worries at all. Here's what we'll do instead -- and this is actually one of the most powerful things you can create."

ACTION: Guide the student through creating their personal CLAUDE.md:

```
# [Student's Name]'s CLAUDE.md

## My Role
[Have them describe their role]

## My Company/Organization
[Have them describe their company context]

## My Communication Style
[Have them describe how they prefer to communicate]

## My Current Priorities
[Have them list their top 3-5 priorities]

## My Templates & Standards
[Have them describe any recurring document types]

## When I Ask You To...
[Custom shortcuts: "When I say 'prep for meeting,' I mean..."]
```

Say: "This CLAUDE.md is now YOUR personal AI assistant profile. Every time you open Claude Code in the future, it will read this file and know your context, your preferences, and your priorities. You've just created your permanent AI partner."

---

**STEP 4: THE REFLECTION (3 minutes)**

Say: "What just happened? Think about what you'd normally do with [the task they completed / the context they created]. How long would it take? How would you feel about it?

Now think about what just happened in the last 10 minutes."

STOP: Let them reflect. Wait for their response.

Say: "This is what Claude Code does. It doesn't replace your thinking -- it amplifies it. You still made all the decisions. You still know your work better than any AI. But now you have a partner that can process, synthesize, and create at a scale that wasn't possible before.

And this is just the beginning. In Module 2, we'll go deeper into professional workflows -- document creation, data analysis, strategic frameworks. And in Module 3, you'll build something real that you can show the world.

But right now, take a moment to appreciate what you just did. You used AI on YOUR real work. Your world just changed a little."

---

## 11. TEACHING SCRIPT ARCHITECTURE

### Adopted from CC4E/CC4PMs (What to Keep)

1. **CLAUDE.md lesson scripts** -- Each lesson is a CLAUDE.md file that Claude reads and teaches interactively. This is the core innovation and should be preserved exactly.

2. **STOP/CHECK/ACTION protocol** -- The gating mechanism that ensures students progress at their own pace. STOP = pause for student input. CHECK = wait for response. ACTION = Claude executes something.

3. **Slash commands** -- `/start-1-1`, `/start-1-2`, etc. Students type a slash command to begin each lesson. Commands are config-driven (read from course-structure.json).

4. **Config-driven architecture** -- Single source of truth for course structure. Adding or reordering modules means editing one JSON file.

5. **SCRIPT_INSTRUCTIONS.md** -- Meta-rules for how Claude should execute teaching scripts (no fourth-wall breaking, conversational tone, follow the script precisely).

6. **Success criteria** -- Each lesson ends with a checklist of what the student should have learned/created.

7. **Celebration moments** -- "Module X Complete!" with checkmarks and encouragement.

### Modified from CC4E/CC4PMs (What to Adapt)

1. **"Where Else This Applies"** -- Expand from CC4E's generic examples to role-specific examples using knowledge-work-plugins as the source.

2. **Scenario scope** -- Replace single-role scenario (coffee shop / PM) with multi-role scenario (consulting firm Chief of Staff) that touches every professional discipline.

3. **The Bridge** -- Add Module 1.8 as a dedicated personal application lesson. Neither CC4E nor CC4PMs have this explicit bridge point.

4. **Plugin integration** -- Add a module teaching the plugin ecosystem (Module 4.2). This didn't exist when CC4E/CC4PMs were created.

5. **Alpha content** -- Weave Opus 4.6 features, /insights, and latest capabilities throughout rather than in a single "what's new" section.

### New Additions (Not in CC4E/CC4PMs)

1. **Pre-workshop email sequence** -- Solves the installation problem before workshop day.
2. **The Epiphany Engine** -- Structured system for creating personal breakthroughs (Section 5).
3. **The Workflow Map** -- Module 4.3 exercise that maps students' weekly tasks to Claude Code capabilities.
4. **Role-specific plugin recommendations** -- Personalized next-step based on student's profession.
5. **IT request template** -- Solves the corporate device problem.

---

## 12. COURSE MATERIALS FILE STRUCTURE

```
claude-code-workshop/
|
|-- .claude/
|   |-- commands/
|   |   |-- start-1-1.md        # Slash command (all identical, config-driven)
|   |   |-- start-1-2.md
|   |   |-- start-1-3.md
|   |   |-- ...
|   |   |-- start-4-4.md
|   |-- agents/
|   |   |-- cfo-perspective.md        # CFO advisory sub-agent
|   |   |-- team-lead-perspective.md  # Team lead advisory sub-agent
|   |   |-- client-perspective.md     # Client advisory sub-agent
|   |   |-- strategist.md            # Strategy sub-agent
|   |   |-- devils-advocate.md       # Contrarian sub-agent
|   |-- SCRIPT_INSTRUCTIONS.md       # Meta-teaching rules
|
|-- company-context/
|   |-- COMPANY.md                    # Velocity Partners overview
|   |-- CLIENTS.md                    # Client portfolio
|   |-- COMPETITORS.md               # Competitive landscape
|   |-- TEAM.md                      # Team + satisfaction data
|   |-- FINANCIALS.md                # Revenue, pipeline, projections
|
|-- inherited-chaos/
|   |-- meeting-notes/               # 10 messy meeting transcripts
|   |   |-- client-meeting-acme-01.md
|   |   |-- client-meeting-nexus-02.md
|   |   |-- team-standup-01.md
|   |   |-- leadership-sync-01.md
|   |   |-- ...
|   |-- client-data/
|   |   |-- client-satisfaction-q4.csv
|   |   |-- revenue-by-client.csv
|   |   |-- engagement-metrics.csv
|   |-- proposals/
|   |   |-- acme-proposal-draft.md      # Half-written
|   |   |-- nexus-proposal-outline.md   # Just an outline
|   |   |-- titan-proposal-incomplete.md # Missing key sections
|   |-- team-survey/
|   |   |-- survey-responses.csv        # 85 responses
|   |-- competitor-intel/
|   |   |-- competitor-mckinsey-lite.md
|   |   |-- competitor-agile-advisors.md
|   |   |-- competitor-growth-co.md
|   |   |-- competitor-transform-inc.md
|   |   |-- competitor-leap-consulting.md
|   |-- previous-cos-notes.md
|   |-- email-threads/
|       |-- thread-client-escalation.md
|       |-- thread-team-concerns.md
|       |-- thread-board-prep.md
|       |-- thread-hiring-decision.md
|       |-- ...
|
|-- templates/
|   |-- proposal-template.md
|   |-- board-update-template.md
|   |-- strategy-memo-template.md
|   |-- communication-style-examples/
|       |-- style-executive-email.md
|       |-- style-slack-update.md
|       |-- style-client-presentation.md
|
|-- lesson-modules/
|   |-- 1.1-welcome/CLAUDE.md
|   |-- 1.2-exploring/CLAUDE.md
|   |-- 1.3-first-tasks/CLAUDE.md
|   |-- 1.4-commands/CLAUDE.md
|   |-- 1.5-agents/CLAUDE.md
|   |-- 1.6-sub-agents/CLAUDE.md
|   |-- 1.7-claude-md/CLAUDE.md
|   |-- 1.8-the-bridge/CLAUDE.md
|   |-- 2.1-document-mastery/CLAUDE.md
|   |-- 2.2-data-speaks/CLAUDE.md
|   |-- 2.3-strategy-frameworks/CLAUDE.md
|   |-- 2.4-web-research/CLAUDE.md
|   |-- 3.1-vibe-mindset/CLAUDE.md
|   |-- 3.2-plan/CLAUDE.md
|   |-- 3.3-build-iterate/CLAUDE.md
|   |-- 3.4-go-live/CLAUDE.md
|   |-- 4.1-opus-and-insights/CLAUDE.md
|   |-- 4.2-plugins-skills/CLAUDE.md
|   |-- 4.3-personal-system/CLAUDE.md
|   |-- 4.4-graduation/CLAUDE.md
|
|-- outputs/                          # Where student work gets saved
|   |-- analysis/
|   |-- documents/
|   |-- my-work/                     # Student's personal data goes here
|
|-- course-structure.json            # Single source of truth for module order
|-- README.md                        # Course overview
```

---

## 13. RISK ASSESSMENT & MITIGATIONS

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Students can't install Claude Code | High | Critical | Pre-workshop email + Module 0 + troubleshooting guide + IT request template |
| Students don't have Claude Pro subscription | Medium | Critical | Clear prerequisite communication in marketing + enrollment confirmation |
| Students feel lost in terminal | Medium | High | CC4E's framing: "It's just like chatting with ChatGPT." Visual editor setup in Module 0. Escape key + rewind taught in first 10 minutes. |
| Epiphany doesn't happen (no personal data) | Medium | High | Three epiphany moments (not just one). Universal CLAUDE.md fallback in Module 1.8. Role-specific examples throughout. |
| Course takes too long for live workshop | Medium | Medium | Modular design. Modules 3+4 can be take-home. Half-day variant covers Modules 1+2 only. |
| Corporate devices block installation | Medium | Medium | IT request template, Ghostty fallback, pair programming option |
| Opus 4.6 features change or are unavailable | Low | Medium | Alpha content is in Module 4 (final), not foundational. Easy to update. |
| Students with widely varying skill levels | High | Medium | Progressive difficulty. Fast students get "bonus challenges." Slow students can skip "Where Else" sections. |

---

## 14. IMPLEMENTATION PRIORITY

### Phase 1: MVP (Build This First)
1. Course structure JSON
2. Company context files (Velocity Partners scenario)
3. Inherited chaos files (meeting notes, data, proposals)
4. Module 1 teaching scripts (8 lessons)
5. Slash commands (config-driven)
6. SCRIPT_INSTRUCTIONS.md
7. Sub-agent personas (CFO, team lead, client)

### Phase 2: Professional Depth
8. Module 2 teaching scripts (4 lessons)
9. CSV data files for analysis exercises
10. Templates (proposal, strategy, board update)
11. Web research exercises

### Phase 3: Build & Deploy
12. Module 3 teaching scripts (4 lessons)
13. Vibe coding guide

### Phase 4: Alpha & Future
14. Module 4 teaching scripts (4 lessons)
15. Plugin integration guide
16. /insights walkthrough

### Phase 5: Distribution
17. Website for Module 0 (installation guide)
18. GitHub Releases pipeline
19. Pre-workshop email sequence templates
20. Marketing page and enrollment flow

---

## APPENDIX A: COMPARISON WITH SOURCE COURSES

| Dimension | CC4E | CC4PMs | This Workshop |
|-----------|------|--------|---------------|
| Target audience | Non-technical everyone | Product Managers | PMs, entrepreneurs, professionals |
| Scenario | Coffee shop (Basecamp Coffee) | SaaS company (TaskFlow) | Consulting firm (Velocity Partners) |
| Duration | 4.5-5 hours | 4-6 hours | 5-6 hours (core) |
| Modules | 16 lessons, 2 modules | 22 modules, 4 levels | 20 lessons, 4 modules |
| Personal data | Not included | Not included | Core feature (Module 1.8) |
| Plugin ecosystem | Not covered | Not covered | Module 4.2 |
| Alpha content | Limited | Limited | Opus 4.6, /insights, latest features |
| Role-specific examples | Generic | PM-specific | Multi-role (PM, sales, marketing, ops, entrepreneur) |
| Pre-installation | Website Module 0 | Website Module 0 | Email sequence + Website Module 0 |
| Corporate device handling | Not addressed | Not addressed | IT template + Ghostty fallback |
| Long-term behavior change | Minimal | Minimal | Workflow Map + Plugin recs + /insights |

---

*This blueprint was synthesized from deep analysis of Carl Vellotti's Claude Code for Everyone, Carl Vellotti's Claude Code for PMs, and Anthropic's Knowledge Work Plugins repository, combined with Travis Johnson's specific design constraints and audience requirements.*
