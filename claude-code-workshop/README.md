# Claude Code Workshop Materials

Welcome! These are the exercise files for the **Claude Code Workshop** — a 42-minute hands-on session teaching non-technical professionals how to use AI for document processing and analysis.

## What You'll Learn

In this fast-paced workshop, you'll master four powerful skills:

### 1. File Processing (10 min)
Process messy, unstructured meeting notes and automatically extract action items, decisions, and next steps.

**Example:** Turn 600 words of rambling meeting notes into a clean action item list.

### 2. Folder Synthesis (10 min)
Synthesize feedback from multiple stakeholders into clear themes, consensus points, and disagreements.

**Example:** Read 5 different perspectives on a website redesign and identify what everyone agrees on vs. where opinions diverge.

### 3. Parallel Delegation (10 min)
Watch Claude coordinate multiple AI agents simultaneously to process 8 project status reports in parallel — completing in 30 seconds what would take you 30 minutes.

**Example:** Get instant portfolio-level insights across all your projects.

### 4. Project Memory (10 min)
Ask questions about everything Claude has processed, demonstrating how context awareness turns documents into queryable knowledge.

**Example:** "Which projects are behind schedule and why?" — answered instantly from earlier analysis.

## Directory Structure

```
claude-code-workshop/
├── exercises/
│   ├── meeting-notes.md          # Exercise 1: Messy meeting notes to process
│   ├── feedback/                 # Exercise 2: 5 stakeholder feedback files
│   │   ├── feedback-sarah.md     # VP Marketing perspective
│   │   ├── feedback-michael.md   # Head of Engineering perspective
│   │   ├── feedback-priya.md     # Customer Success perspective
│   │   ├── feedback-james.md     # CFO perspective
│   │   └── feedback-elena.md     # Product Designer perspective
│   ├── projects/                 # Exercise 3: 8 project status reports
│   │   ├── project-alpha.md      # Customer Onboarding Redesign
│   │   ├── project-beta.md       # Mobile App Launch
│   │   ├── project-gamma.md      # Data Analytics Platform
│   │   ├── project-delta.md      # Partner Integration API
│   │   ├── project-epsilon.md    # Employee Training Portal
│   │   ├── project-zeta.md       # Compliance Automation
│   │   ├── project-eta.md        # Marketing Automation Upgrade
│   │   └── project-theta.md      # Customer Support Chatbot
│   └── my-work/                  # Exercise 4: Bring your own files
│       └── README.md             # Instructions for using with your own work
├── SETUP.md                      # Detailed setup instructions
└── README.md                     # This file
```

## Getting Started

### Before the Workshop

1. **Install Google Antigravity** (VS Code fork for AI development)
   - Download: [URL provided in SETUP.md]

2. **Get Claude Subscription** ($20/month Pro or $100/month Max)
   - Sign up at: https://claude.ai/settings/billing

3. **Install Claude Code CLI**
   ```bash
   npm install -g @anthropic-ai/claude-code
   ```

4. **Download this folder** and open in Antigravity
   ```bash
   # Navigate to this folder in terminal
   cd claude-code-workshop/
   ```

5. **Verify everything works**
   ```bash
   claude "What day of the week is it?"
   ```

**Full setup instructions:** See [SETUP.md](./SETUP.md)

### During the Workshop

Follow along with the instructor. Each exercise builds on the previous one.

You'll type commands like:
```bash
claude "Read meeting-notes.md and extract all action items"
```

That's it. No coding. No complex setup. Just natural language commands.

## Who This Workshop Is For

- **Product Managers** — Process user feedback and feature requests
- **Entrepreneurs** — Synthesize market research and customer interviews
- **Marketing Professionals** — Analyze campaign data and content performance
- **Operations People** — Organize project status and identify blockers
- **Anyone drowning in documents** — Meeting notes, reports, feedback, emails

## What Makes This Different

**Traditional Approach:**
- Manual reading and note-taking: 2-3 hours
- Copy-pasting into spreadsheets: tedious
- Forgetting important details: common
- Analysis gets skipped due to time constraints

**Claude Code Approach:**
- AI reads everything: 30 seconds
- AI extracts insights: automatic
- AI remembers everything: perfect recall
- Analysis happens every time: no shortcuts

**Result:** Tasks that took hours now take minutes.

## Real-World Applications

After this workshop, you can use these skills for:

- **Meeting notes** → Action item tracking
- **Customer feedback** → Theme identification
- **Status reports** → Portfolio insights
- **Research documents** → Key findings extraction
- **Survey responses** → Sentiment analysis
- **Email threads** → Decision documentation
- **Interview transcripts** → Insight synthesis
- **Competitive analysis** → Strategy recommendations

If it's written down, Claude can help you make sense of it.

## Workshop Outcomes

By the end of 42 minutes, you will:

✅ Understand how to give Claude clear instructions
✅ Process documents 10-20x faster than manual reading
✅ Extract insights you would've missed
✅ Coordinate parallel AI agents (without knowing you're doing it)
✅ Use context awareness to answer complex questions
✅ Apply these skills to your actual work

## After the Workshop

### Use With Your Own Work

1. Navigate to `exercises/my-work/`
2. Drag in any document from your real work
3. Use the same commands you learned
4. Get real value immediately

### Continue Learning

- Claude Code Documentation: https://docs.claude.ai/code
- Antigravity Community: [URL]
- Advanced Workshops: [URL]

## Files Are Realistic

All exercise files are **realistic, authentic documents** that mirror real business scenarios:

- Meeting notes include typos, tangents, and buried action items
- Feedback files represent different stakeholder perspectives with real tensions
- Project status reports show Green/Yellow/Red projects with realistic challenges
- Nothing is artificially clean or simplified

This gives you practice with real-world messiness.

## Technical Requirements

- **Computer:** Mac, Windows, or Linux
- **Internet:** Required for Claude API access
- **Software:** Google Antigravity (free), Claude subscription ($20-100/month)
- **Technical Skill:** None required — if you can type, you can do this workshop

## Support

- **During Workshop:** Ask instructor
- **After Workshop:** Claude Code documentation and community
- **Technical Issues:** See SETUP.md troubleshooting section

## License & Usage

These materials are provided for workshop participants. Feel free to:
- Practice with these files as much as you want
- Share commands and techniques with colleagues
- Apply skills to your own work
- Reference materials after the workshop

## Instructor Notes

This workshop is designed to be delivered in **exactly 42 minutes**:

- 2 minutes: Welcome and overview
- 10 minutes: Exercise 1 (File Processing)
- 10 minutes: Exercise 2 (Folder Synthesis)
- 10 minutes: Exercise 3 (Parallel Delegation)
- 8 minutes: Exercise 4 (Project Memory)
- 2 minutes: Wrap-up and next steps

Timing is tight. Keep it moving!

---

**Ready to begin?** Open [SETUP.md](./SETUP.md) to get started.

**Questions?** Ask the instructor during the workshop.

**Let's turn 3 hours of document work into 3 minutes of AI work.**
