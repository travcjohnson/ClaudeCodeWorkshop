# Claude Code Workshop Setup Guide

Quick-reference setup instructions to get you ready for the workshop.

## Prerequisites

- **Claude Pro ($20/month) or Claude Max ($100/month)** subscription
  - Sign up at: https://claude.ai/settings/billing
  - Pro recommended for most users
  - Max provides higher usage limits for power users

## Step-by-Step Setup

### 1. Install Google Antigravity

Google Antigravity is a fork of VS Code optimized for AI development.

**Download:**
- Mac: [Download Link]
- Windows: [Download Link]
- Linux: [Download Link]

**Install:**
- Mac: Open `.dmg` file, drag to Applications folder
- Windows: Run `.exe` installer
- Linux: Follow distribution-specific instructions

### 2. Install Claude Code CLI

Open terminal in Antigravity (View > Terminal or `Ctrl+backtick`) and run:

```bash
npm install -g @anthropic-ai/claude-code
```

Wait for installation to complete (may take 1-2 minutes).

### 3. Verify Installation

Test that Claude Code is working:

```bash
claude "What day of the week is it?"
```

You should see Claude respond with today's day of the week.

If you see an error, see Troubleshooting section below.

### 4. Download Workshop Materials

Download this workshop folder and open it in Google Antigravity:

1. File > Open Folder
2. Navigate to `claude-code-workshop/`
3. Click "Open"

### 5. Open Terminal

Make sure you have a terminal open:

- **Mac/Linux:** View > Terminal (or `Ctrl+backtick`)
- **Windows:** View > Terminal (or `Ctrl+backtick`)

You should see a command prompt at the bottom of your screen.

### 6. Navigate to Exercises

```bash
cd exercises
```

Now you're ready for the workshop!

## Quick Command Reference

| Command | What It Does |
|---------|-------------|
| `claude "your request"` | Send request to Claude |
| `cd exercises` | Navigate to exercises folder |
| `ls` | List files in current directory |
| `pwd` | Show current directory path |
| `clear` | Clear terminal screen |

## Troubleshooting

### "claude: command not found"

**Solution 1:** Restart your terminal
1. Close terminal panel
2. Open new terminal (View > Terminal)
3. Try `claude` again

**Solution 2:** Check Node.js installation
```bash
node --version
```

If this fails, install Node.js from: https://nodejs.org/

**Solution 3:** Reinstall Claude Code
```bash
npm uninstall -g @anthropic-ai/claude-code
npm install -g @anthropic-ai/claude-code
```

### "Permission denied" errors

**Mac/Linux:**
```bash
sudo npm install -g @anthropic-ai/claude-code
```

**Windows:** Run terminal as Administrator

### Claude responds with authentication error

Make sure you have an active Claude Pro or Max subscription:
1. Go to https://claude.ai/settings/billing
2. Verify subscription is active
3. Try command again

### Other Issues

**Clear cache and try again:**
```bash
npm cache clean --force
npm install -g @anthropic-ai/claude-code
```

**Still stuck?** Ask the workshop instructor for help.

## Workshop Exercises Overview

During the workshop, you'll learn 4 skills:

### Exercise 1: File Processing
Process messy meeting notes and extract action items

### Exercise 2: Folder Synthesis
Synthesize feedback from multiple stakeholders into themes

### Exercise 3: Parallel Delegation
Watch Claude coordinate 8 agents to process 8 project files simultaneously

### Exercise 4: Project Memory
Use Claude's context awareness to answer questions about processed data

## Resources

- Claude Code Documentation: https://docs.claude.ai/code
- Antigravity Docs: [URL]
- Workshop Materials: This folder
- Instructor Support: Available during workshop

## Post-Workshop

After the workshop, you can use Claude Code for your actual work:

1. Navigate to `exercises/my-work/`
2. Add your own files
3. Use the same commands you learned today

The skills you learn in 42 minutes will work for any document processing task.

---

**Ready to begin?** Wait for the instructor to start Exercise 1.
