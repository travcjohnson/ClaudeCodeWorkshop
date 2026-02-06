# FINAL WORKSHOP PLAN: Claude Code for Professionals

**Host:** Travis Johnson
**Duration:** 42 minutes active session (60-minute window with pre-session and post-session)
**Audience:** PMs, entrepreneurs, marketers, ops professionals, knowledge workers
**Tool:** Google Antigravity (VS Code fork, free) + Claude Code CLI in integrated terminal
**Date:** February 5, 2026

---

## Table of Contents

1. [Design Principles](#1-design-principles)
2. [Pre-Work Email Template (48 Hours Before)](#2-pre-work-email-template-48-hours-before)
3. [Pre-Session Setup (-15:00 to 0:00)](#3-pre-session-setup--1500-to-000)
4. [ACT 1: The Hook (0:00 - 4:00)](#4-act-1-the-hook-000---400)
5. [ACT 2: Demo-Then-Do Sequence (4:00 - 22:00)](#5-act-2-the-demo-then-do-sequence-400---2200)
6. [ACT 3: The Bridge (22:00 - 37:00)](#6-act-3-the-bridge---personal-breakthrough-2200---3700)
7. [ACT 4: The Close (37:00 - 42:00)](#7-act-4-the-close-3700---4200)
8. [Post-Session (42:00+)](#8-post-session-4200)
9. [Follow-Up Email Template (Within 24 Hours)](#9-follow-up-email-template-within-24-hours)
10. [Quick Reference Card](#10-quick-reference-card)
11. [Emergency Contingencies](#11-emergency-contingencies)
12. [Exercise Assets to Create](#12-exercise-assets-to-create)
13. [Timing Summary](#13-timing-summary)

---

## 1. Design Principles

These principles govern every decision in this plan. When in doubt, refer back here.

**Cognitive Load:** Maximum 3-4 new concepts for non-technical adults in 42 minutes. The four concepts are: (1) file processing, (2) folder synthesis, (3) parallel delegation, (4) project memory. Every exercise teaches ONE of these. Nothing else is introduced.

**Progressive Disclosure:** Never mention agents before minute 17. Never mention CLAUDE.md before minute 22. Never foreshadow capabilities beyond the current exercise. The one exception is the cliffhanger at the end of Exercise 2.

**Demo-Then-Do:** Travis shows the result BEFORE they attempt it. The audience must SEE success before they ATTEMPT success. This eliminates fear of the unknown.

**No One Left Behind:** Every step introduces ONE new thing. Completion problems (partial prompts) scaffold the bottom 10%. Speed lanes ("try a different format") engage the top 10%. The buddy system catches everyone in between.

**Name the Skill, Not the Tool Feature:** "File processing" not "the @ symbol." "Folder synthesis" not "multi-file analysis." "Parallel delegation" not "subagent spawning." "Project memory" not "CLAUDE.md configuration." Students leave with human capabilities, not tool trivia.

**Transfer is Everything:** The Bridge (minutes 22-37) is the entire point. Exercises 1-3 are scaffolding for the Bridge. If time runs short, protect the Bridge. Everything else is sacrificial except the close.

---

## 2. Pre-Work Email Template (48 Hours Before)

**Subject:** Your Claude Code Workshop: 3 Things to Do Before Thursday

**Body:**

Hi [Name],

I am looking forward to seeing you at the Claude Code workshop on [Date]. To make sure we hit the ground running, I need you to do three things before you arrive. Total time: about 20 minutes.

**Thing 1: Install the tools (10 minutes)**

You need two things on your laptop:

1. **Google Antigravity** (free VS Code fork): Download at [ANTIGRAVITY-DOWNLOAD-URL]. Install it and open it once to confirm it works.

2. **Claude Code CLI**: You will need a Claude Pro subscription ($20/month) or Claude Max ($100/month). If you do not have one, subscribe at claude.ai/settings.

Then open the terminal inside Google Antigravity (View > Terminal, or Ctrl+backtick) and run:

```
npm install -g @anthropic-ai/claude-code
```

Then type `claude` and press Enter. If you see the Claude Code interface, you are ready.

**Thing 2: Verify it works (2 minutes)**

In that same terminal, type:

```
claude "What day of the week is it?"
```

If you get an answer, take a screenshot and reply to this email with it. That is your confirmation.

If you get an error, reply to this email with the error message. I will personally help you fix it before the workshop.

**Thing 3: Bring one file (2 minutes)**

Find ONE file from your real work. Meeting notes. A spreadsheet. A report. A proposal draft. Customer feedback. Anything messy that you wish someone would clean up for you.

Save it to your Desktop. You will use it during the workshop.

Do not overthink this. The messier the better.

---

**If you are on a corporate device** and cannot install software:

- Option A: Bring a personal laptop instead.
- Option B: Forward this email to your IT department with the subject "Software installation request for professional development workshop" and ask for permission to install Node.js and Claude Code.
- Option C: If neither works, come anyway. You will pair with someone and follow along on their screen.

See you Thursday.

Travis

P.S. If you have ANY trouble, reply to this email. I will not let you walk into that room unprepared.

---

## 3. Pre-Session Setup (-15:00 to 0:00)

### Room Configuration

- Travis's laptop connected to projector, terminal open, font size large enough to read from the back row
- Lo-fi instrumental music playing through Bluetooth speaker (ambient, not distracting)
- 1-2 technical assistants briefed on their role: "Help anyone who is stuck so I never stop teaching. Walk the room. Look for confused faces. If someone raises their hand, go to them immediately."

### Slide Sequence

| Time | Slide Content |
|------|---------------|
| -15:00 | "Welcome! Open Google Antigravity. Open the terminal (View > Terminal). Type `claude` and press Enter. If it works, you are ready." |
| -10:00 | Same slide. Travis and assistants walk the room helping anyone stuck. "Hi, what are you seeing? Let me take a look." |
| -5:00 | "Find the person sitting next to you. Say hi. That is your buddy for the next hour." |
| -2:00 | "We start in 2 minutes." Travis moves to front. Music fades. |

**Why this matters:** The 8-minute setup problem is solved by starting it 15 minutes early. Anyone who arrives on time has already been setting up for 10 minutes. The buddy system is established before the session starts, creating social bonds and a support network that reduces Travis's troubleshooting burden by half.

---

## 4. ACT 1: The Hook (0:00 - 4:00)

---

### 0:00 - 0:45 | The Hook + Hand Raise (45 seconds)

Travis, center stage. No slides. Direct eye contact with the room.

> "People don't care how AI can change the world until their world is changed by AI."

[Beat. Let it land. Two full seconds of silence.]

> "Quick show of hands -- how many of you have used ChatGPT or Claude for something at work?"

[Hands go up. Scan the room. Nod.]

> "Great. Most of you. Now keep your hand up if you have used AI in a terminal or command line."

[Most hands drop.]

> "Perfect. Look around the room. That gap -- hands up, hands down -- that is the difference between using AI as a search engine and using AI as a work machine. By the time we are done today, every hand goes up for both questions."

[Pause. Let the room absorb the gap they just saw.]

> "And I know that might sound intimidating. A year ago, the most technical thing I did with AI was paste my tax forms into ChatGPT and ask it to find deductions. That was my entire AI life."

**Presentation notes:** The hand raise accomplishes everything a 7-minute credibility sequence does, in 30 seconds. It establishes: (a) they are already AI users, (b) there is a gap, (c) you will close the gap today, (d) they have physically committed by raising their hand. First audience participation within 90 seconds.

---

### 0:45 - 1:45 | Dennis's Story (60 seconds)

> "But let me tell you about my friend Dennis. Dennis is a filmmaker. Not a coder. Not a tech person. A filmmaker. He heard about this tool called Claude Code and decided to try it. Within one session -- one single session -- he built a complete website for his production company. From scratch. In a terminal. He had never written a line of code in his life."

[Flash the 200-comment OpenClaw screenshot on screen for exactly 3 seconds. Do not explain it. Just show it.]

> "He posted about it online and 200 people lost their minds in the comments. Because it was not supposed to be possible. Filmmakers don't build websites."

[Beat.]

> "Except now they do."

**Why Dennis leads:** Dennis IS the hook. A filmmaker who built a website is more relatable and more surprising than Travis's own story. The audience thinks: "If a filmmaker can do this, maybe I can too." Dennis is the "why" -- ordinary people gaining extraordinary capability.

---

### 1:45 - 2:30 | Travis's Story, Compressed (45 seconds)

> "When I saw what Dennis did, I went all in. Within three months, I had founded an AI consulting company. Real clients. Real revenue. Restaurant groups, engineering firms, healthcare companies -- all of them using Claude Code to transform how they work."

[No logos. No names lingered on. Speed is credibility here.]

> "And I built all of it without a computer science degree. I built it because I had the same tool you have open on your laptops right now."

> "Dennis is a filmmaker. My clients are therapists, restaurateurs, engineers. None of them are technical. Neither are you. And that is exactly the point."

**Why this line matters (learning science):** This converts the credibility stories from "look what I can do" to "look what people like you can do." It bridges from Travis's experience to the audience's potential.

---

### 2:30 - 3:15 | The Mission, Compressed (45 seconds)

[Drop your voice. Slower. More intimate.]

> "But here is the thing that really changed me. I am part of a team building a platform to help churches manage baptisms -- to make it possible for 100,000 people a year to have that experience tracked, followed up on, supported."

> "That project only exists because of AI. I could not have built it without Claude Code. It is the most meaningful thing I have ever worked on, and a year ago it would have been impossible for someone like me."

**Delivery note:** The dynamic range signals importance. Near-whisper for the baptism story. Full projection for the next section. The contrast makes both land harder.

---

### 3:15 - 3:45 | The Bridge to Them (30 seconds)

[Full voice. Direct. Fast.]

> "Everybody has their version of that. Maybe yours is not baptisms. Maybe it is a tool your team needs. Maybe it is a side project you have been dreaming about. Maybe it is just getting through your inbox without wanting to throw your laptop out a window."

> "Whatever it is, what I am going to show you in the next 40 minutes will make it possible."

---

### 3:45 - 4:00 | Transition (15 seconds)

> "But I do not want to just tell you. I want you to feel it. So let us stop talking and start doing."

[Walk to your laptop. Slide changes to setup verification.]

---

## 5. ACT 2: The Demo-Then-Do Sequence (4:00 - 22:00)

---

### 4:00 - 5:00 | Setup Verification + Help Signals (60 seconds)

> "Everyone should have Claude Code open from when you arrived. Thumbs up if you are in and ready."

[Scan the room.]

> "If you are not ready yet, raise your hand -- [Assistant name] will come to you right now. Everyone else, eyes on my screen."

[Do NOT wait for 100%. Move on. Assistants handle stragglers.]

> "One rule for the next 40 minutes: if at any point something does not work, raise your hand and say 'stuck.' My team will come help you immediately. Do not sit there staring at an error message for 2 minutes. Two minutes of confusion becomes 20 minutes of falling behind. Say 'stuck' and we fix it. Deal?"

[Room nods or says "deal."]

> "Also -- remember the person sitting next to you? That is your buddy. If you get stuck, ask them first. If you are both stuck, raise your hand."

---

### 5:00 - 6:00 | Zero Friction First Win (60 seconds)

**Purpose:** Their first terminal interaction succeeds with zero file complexity. Proves the tool works. Shared laugh. Eliminates compound novelty in Exercise 1.

> "Before we get into the real stuff, let us make sure the magic works. Everyone type exactly this into your terminal:"

[Slide shows: `claude "what day of the week is it?"`]

> "Just copy what you see on the screen. Hit enter."

[Wait 15 seconds. Responses appear.]

> "Did everyone get an answer? Raise your hand if Claude told you what day it is."

[Hands go up. Room laughs.]

> "Congratulations. You just gave your first command to an AI in a terminal. That is the hardest part. Everything from here gets more interesting."

**Why this works (learning science):** This eliminates the compound novelty problem. When Exercise 1 begins, they already know how to type a command and get a response. The only new thing in Exercise 1 is file processing -- ONE new concept, not four.

---

### 6:00 - 12:00 | EXERCISE 1: Process Messy Meeting Notes -- "File Processing" (6 minutes)

---

**6:00 - 7:30 | Travis Demos Live (90 seconds)**

> "Watch my screen. I have a set of meeting notes from a real meeting. They are a mess. Typos, half-sentences, random tangents -- you know the kind."

[Show the raw meeting notes file on screen for 3 seconds. Let them see the chaos.]

> "I am going to ask Claude to turn this into something I can actually use. Watch my thought process: I have messy notes. I want structured action items. So my prompt tells Claude what I have and what I want."

[Type the command. Narrate as it runs.]

```
claude "Read the file meeting-notes.md and create a structured summary with key decisions, action items with owners, and open questions"
```

> "Watch. It is reading the whole file... it is identifying the key topics... and here comes the output."

[Output appears. Read 2-3 lines aloud.]

> "Structured summary. Key decisions. Action items with owners. That took 6 seconds. That meeting was 45 minutes long."

[Let the room react. Do not rush past this moment.]

---

**7:30 - 7:45 | Instruction with Completion Problem (15 seconds)**

> "Your turn. On the screen you will see a starter prompt. Fill in what you want Claude to do with the notes."

[Slide shows:]
```
claude "Read the file meeting-notes.md and _______________"
```

> "If you are not sure what to write, just copy my exact prompt from the demo. If you want to try your own version, go for it. Three minutes. Hands on keyboards in 3... 2... 1... go."

[Start visible timer on screen: 3:00]

**Why the completion problem:** The bottom 10% gets scaffolding (the prompt structure is given). The top 10% ignores the scaffold and writes from scratch. Both succeed. Both learn. This is one of the most robust findings in cognitive load research.

---

**7:45 - 10:15 | Room Works (2.5 minutes)**

[Travis walks the room. Sportscaster narration.]

> "I am seeing some outputs coming in already... [Name], look at that -- it pulled out four action items you probably would not have caught reading it manually..."

> "About half the room is done. If you are still going, totally normal -- complex files take a moment."

> "If you finished early, try this: ask Claude for the same summary but as a table, or as a Slack message to your team. See what changes."

**Speed lane for fast finishers:** "Try asking for a different format" deepens the same concept without introducing new ones. It costs zero extra time because it only activates for people who are ahead.

---

**10:15 - 11:30 | Harvest + Micro-Reflection (75 seconds)**

> "Time. Who got something good? [Name], what did yours pull out?"

[One person shares for 15 seconds.]

> "Beautiful. Anyone get something they did not expect?"

[One more person, 15 seconds.]

**Micro-reflection (the critical 15 seconds that prevent learned helplessness):**

> "Quick question for the room: why did that work? What did you tell Claude that made it give you what you wanted?"

[Let 1-2 people answer. Typical answers: "I told it what I had and what I wanted." "I was specific about the format."]

> "Exactly. You told it what you had and what you needed. That is the pattern. That is file processing. And you will use that pattern every single day."

**Why this matters:** The micro-reflection shifts attribution from "the tool is magic" to "I gave it good instructions." This is the antidote to learned helplessness. Naming the skill ("file processing") creates a retrievable chunk in long-term memory.

---

**11:30 - 12:00 | Transition to Exercise 2 (30 seconds)**

> "That was one file. Now here is the question: can it handle five files at once and find the patterns across all of them? Let us test that."

**Why this framing:** Posing it as a question re-engages curiosity. It is a challenge, not a continuation.

---

### 12:00 - 17:00 | EXERCISE 2: Synthesize a Folder -- "Folder Synthesis" (5 minutes)

---

**12:00 - 13:00 | Travis Demos (60 seconds)**

> "I have a folder of feedback files here -- five different people, five different formats, five different opinions about the same project."

[Show the folder listing for 2 seconds.]

> "One command."

```
claude "Read all the files in the feedback/ folder and synthesize the common themes. What does everyone agree on? Where do they disagree?"
```

[Run it. Output appears.]

> "It just cross-referenced five documents and found the three themes everyone agrees on and the two where they disagree. That would have taken you a full afternoon with a whiteboard and a headache."

---

**13:00 - 13:15 | Instruction (15 seconds)**

> "Your folder has feedback files ready to go. Same pattern: tell Claude what you have and what you want. Three minutes. Go."

[Timer: 3:00]

---

**13:15 - 15:15 | Room Works (2 minutes)**

[Walk the room. Ambient narration. Touch base with anyone struggling.]

> "I see some great synthesis coming through... look at how it organized the disagreements separately from the agreements..."

---

**15:15 - 15:45 | Pair Share (30 seconds)**

> "Stop. Turn to your buddy. Show them what you got. Did your synthesis catch the same themes? You have 30 seconds."

[Room buzzes with conversation. Energy spikes.]

---

**15:45 - 16:30 | Harvest + Micro-Reflection (45 seconds)**

> "Who noticed something in the synthesis that they would have missed reading the files individually?"

[One person shares.]

> "Why did that work better than reading them one at a time?"

[Typical answer: "It could see all five at once." "It found patterns across files."]

> "Right. You just went from processing one file to synthesizing a whole folder. That is folder synthesis. Same pattern: tell it what you have, tell it what you need."

**Variation prompt (30 seconds, for fast finishers during the pair share):**

> "If you finished early: change one thing about your prompt. Ask for a different format, or a different focus. See what changes."

**Why the variation prompt:** This proves they control the output. The tool is responsive to THEIR decisions. Evidence of personal agency is the antidote to helplessness.

---

**16:30 - 17:00 | The Cliffhanger (30 seconds)**

> "You just processed five files at once. What if I told you Claude could process 50 files at the same time?"

[Pause. Let curiosity build.]

> "What you are about to see is the single most jaw-dropping thing Claude Code can do. Just watch."

**Why the cliffhanger:** This creates anticipation without adding cognitive load. They do not know how it works yet. They just know something big is coming.

---

### 17:00 - 22:00 | EXERCISE 3: Parallel Agents -- "Parallel Delegation" (5 minutes, DEMO ONLY)

**Design decision:** Exercise 3 is DEMO ONLY, not demo-then-do. This saves 3 minutes for the Bridge (where transfer happens). The cognitive jump from "one folder" to "8 parallel agents" is the steepest cliff. Watching the demo delivers the awe. Attempting replication at this complexity level risks frustration and time overrun. The Bridge will give them a chance to use simpler parallel processing on their own files if they want.

---

**17:00 - 19:30 | Travis Demos Live -- The Full 8-Agent Show (2.5 minutes)**

> "I have 8 project files here. Each one is a different piece of a consulting engagement. In a normal world, you would read each one, take notes, write a summary, move to the next. That is 8 files times maybe 15 minutes each -- two hours of focused work."

> "Watch what happens when I tell Claude to process them all at the same time."

```
claude "Use subagents to analyze each file in the projects/ folder simultaneously. For each file, extract the key findings, risks, and recommended next steps. Then combine everything into one executive summary."
```

[Run the command. The terminal fills with parallel output from 8 agents working at once.]

[LET IT RUN. Do not talk over it for 10-15 seconds. Let the visual of 8 simultaneous processes fill the screen. Let the room watch in silence.]

> "Eight files. Eight agents. All working at the same time. Done in..."

[Check the timer.]

> "...twelve seconds."

[Long pause. Let the number land.]

> "Two hours of work. Twelve seconds."

[Hold silence for 3 full seconds. This is the jaw-drop moment. Let it breathe.]

---

**19:30 - 20:30 | The Confidence Line + Micro-Reflection (60 seconds)**

> "Now here is the thing I need you to hear. The prompt I just used was one sentence. One English sentence. 'Use subagents to analyze each file and combine the findings.' That is the entire command. One sentence."

[Beat.]

> "Why did that work? Because Claude already knows how to read files -- you proved that in Exercise 1. It already knows how to synthesize -- you proved that in Exercise 2. Parallel delegation is just telling it to do both of those things at the same time. Same pattern, bigger scale."

**Why this matters:** This closes the confidence gap by showing the complexity is in the tool, not in the user. And it connects Exercise 3 back to Exercises 1 and 2, reinforcing the progressive skill ladder.

---

**20:30 - 21:00 | The Group Reaction Harvest (30 seconds)**

> "Show of hands -- who just watched something happen that would normally take them an hour or more?"

[Hands go up.]

> "That feeling right now? That 'wait, what just happened?' feeling? That is the feeling. That is why we are here."

---

**21:00 - 22:00 | The Impasse Sentence + Transition to Bridge (60 seconds)**

[Shift energy. Slower. More deliberate. This is the emotional hinge of the entire workshop.]

> "But here is the thing. Everything you have seen so far used files I prepared. Demo files. Practice data. It is cool. But cool is not the same as useful."

> "The real question is: does this work on YOUR stuff?"

[Pause.]

> "Let us find out."

**Why this is the most important transition in the workshop:** This single sentence reframes everything from "watching a demo" to "testing a hypothesis about my own life." It creates the impasse that insight research says is required for an aha moment. The audience has seen capability (Exercises 1-3). Now they need to discover relevance (the Bridge).

---

## 6. ACT 3: The Bridge -- Personal Breakthrough (22:00 - 37:00)

**This is the entire point of the workshop.** Everything before this was scaffolding. The Bridge is where learning becomes doing. If you cut time from anywhere, cut it from Exercises 1-3, never from the Bridge. Protect these 15 minutes at all costs.

---

### 22:00 - 23:00 | The Setup -- Two Options Only (60 seconds)

> "I asked you in my email to bring one file from your real work. Some of you did. Some of you did not. Both are fine. Here are your two options."

[Slide shows exactly two options:]

> "Option A: You brought a file from your real work. Drag it into the 'my-work' folder that is in your exercise materials. You are going to ask Claude to do something useful with it."

> "Option B: You did not bring a file. You are going to do something just as powerful. You are going to teach Claude who you are by creating your personal memory file. I will walk you through it."

> "Pick one. Right now. Raise your hand if you are doing Option A."

[Count hands.]

> "Everyone else, you are Option B. Both paths end in the same place. Let us go."

**Why exactly two options:** Decision paralysis is the enemy of transfer. More than two options causes people to freeze. The paradox of choice research shows that fewer options increase action.

---

### 23:00 - 23:30 | Getting Started (30 seconds)

**For Option A (file-bringers):**

> "Option A people: drag your file into the my-work folder. Then think about what you want Claude to do with it. Use the same pattern we have been using all session: tell it what you have, tell it what you need."

[Slide shows cheat-sheet prompt:]
```
claude "Read [your file] and give me the 3 most important takeaways"
```

> "You can use this prompt exactly as written, or you can write your own. Whatever feels right."

**For Option B (CLAUDE.md creators):**

> "Option B people: type this into your terminal:"

```
claude "Help me create a CLAUDE.md file. Ask me questions about my role, my company, how I like to communicate, and what I work on most."
```

> "Then just answer its questions. You are going to teach Claude who you are."

---

### 23:30 - 32:00 | The Personal Exercise (8.5 minutes)

[Timer: 8:00 visible on screen.]

[Travis walks the room. This is the most important walking-the-room of the session. Spend more time here than anywhere else. This is where epiphanies happen.]

**Narration during this section (sportscaster style, every 90-120 seconds):**

Minute 24-25:
> "I see someone over here running their actual client feedback through the synthesizer right now... [Name], how is that looking?"

Minute 25-26:
> "Someone just created a CLAUDE.md that teaches Claude their company's communication style. Next time they open Claude Code, it already knows how they write."

Minute 26-27:
> "If you are getting good results, push it. Ask follow-up questions. Ask it to go deeper. Ask it to reformat the output for your boss."

Minute 28-29:
> "I see some real work getting done over here. [Name], what did it pull out of your meeting notes? ... That is incredible. How long would that have taken you normally?"

Minute 30-31:
> "If you finished your first task, try a second one. Process another file. Or ask Claude to take your result and turn it into an email, a presentation outline, a Slack message."

**For people who are stuck:**
Walk directly to them. Sit down. Look at their screen. Say: "What are you working with? Tell me about the file." Then help them write a prompt. Do not take over their keyboard. Guide them verbally.

**For assistants:**
Same protocol. Walk to anyone with a hand up. Ask what they are trying to do. Help them frame it as a prompt. Move on.

---

### 32:00 - 33:00 | Screenshot Your Win (60 seconds)

> "Everyone stop for 10 seconds. Look at your screen."

[Pause.]

> "If you got a result -- whether it is a processed file or your personal CLAUDE.md -- take a screenshot right now. Text it to yourself. That is your proof that this works on YOUR stuff. That screenshot is your Monday morning reminder."

[Give them 30 seconds to screenshot.]

---

### 33:00 - 35:00 | Monday Morning Prompt (2 minutes)

> "Now I want you to do one more thing. Do not hit enter. Just type."

> "Type the prompt you will send Claude on Monday morning. The first real task you will give it when you sit down at your desk next week. Think about your actual Monday. What lands in your inbox? What meeting are you prepping for? What pile have you been avoiding?"

[60 seconds of quiet typing. Walk the room. Read over shoulders.]

> "You do not need to run it now. Just having it typed means you are 2x more likely to actually do it on Monday. That is not a guess -- that is what the research says about writing down specific intentions."

**Why this works (learning science):** Implementation intentions (Gollwitzer, 1999) double the probability of follow-through compared to general goals. Specifying when, where, and how you will perform a behavior dramatically increases the likelihood of doing it. They now have the exact prompt they will use.

---

### 35:00 - 37:00 | The Reflection + Emotional Peak (2 minutes)

[Return to the front. Low voice. Slow pace.]

> "For the people who brought a file: you just processed your REAL work with AI. Not a demo. Not a practice file. Your actual work. How long would that have taken you normally?"

[Let 2-3 people answer. "An hour." "A whole afternoon." "I have been putting it off for two weeks."]

> "For the people who created a CLAUDE.md: you just built a personal AI assistant that knows your role, your company, and how you think. Every future session starts with that context. You never have to explain yourself to it again."

[Beat.]

**The Key Sentence:**

> "Everything you just did, you did by typing one English sentence into a terminal. That is the entire skill."

[Hold silence for 3 seconds.]

**Why this is the most important sentence in the workshop:** It accomplishes four things simultaneously: (1) reduces perceived complexity to one action, (2) attributes success to the student, (3) names the transferable skill, (4) eliminates the "I need to remember all the steps" fear.

---

## 7. ACT 4: The Close (37:00 - 42:00)

---

### 37:00 - 37:30 | The "Without Me" Test (30 seconds)

> "Here is the test of whether this workshop worked. On Monday, without me, without these slides, without this room: can you open your terminal, type 'claude', and give it a task?"

[Pause.]

> "You have already done it three times in the last 30 minutes. You have the prompt typed and ready. The answer is yes."

**Why this comes first in the close:** It reframes the workshop experience as evidence of their own capability before any sales pitch. They leave believing in themselves, not in Travis.

---

### 37:30 - 38:00 | The Callback (30 seconds)

> "At the beginning, I asked you to raise your hand if you had used AI in a terminal. Let me ask a different question. Raise your hand if you just did something with Claude Code that surprised you."

[Hands go up.]

[Smile. Nod. Let the room see all the hands.]

---

### 38:00 - 39:00 | Group Share (60 seconds)

> "Who got a result on their own file that surprised them? One sentence: what did Claude do?"

[2-3 people share. 15 seconds each. Travis reacts: "That is amazing." "See, that is exactly what I am talking about." "How long would that have taken you?"]

**Why group share instead of a pitch:** Social proof. Seeing peers succeed is more convincing than any feature teaser. This ends on collective satisfaction rather than a CTA.

---

### 39:00 - 40:00 | The One Feature Teaser (60 seconds)

> "Here is what I did not show you today. There is a file called CLAUDE.md -- some of you just started building one. In the full course, you build a complete personal AI system around that file. Your role. Your templates. Your communication style. Your recurring workflows. So that every time you open Claude Code, it is not a blank slate -- it is YOUR assistant. It already knows you. It writes like you. It thinks about the things you think about."

> "That is the difference between what you did today and what becomes possible over the full course."

---

### 40:00 - 41:00 | The Fork in the Road (60 seconds)

> "You have two options. Option one: you close your laptop, go home, tell someone you tried a cool thing, and forget about it by next Friday. That is what happens to 90% of workshop attendees."

> "Option two: you go deeper. The full course is 8 modules. You will build real applications. You will deploy them with a URL you can share. You will set up a permanent AI workflow that changes how you work every single day."

[Show QR code / URL on screen.]

> "That link is where you sign up: [COURSE-SIGNUP-URL]. It will be live for 48 hours."

---

### 41:00 - 41:30 | Community Tease (30 seconds)

> "One more thing. You are not alone in this. There is a community of people just like you figuring this out together. I also host events with Anthropic right here in Orange County. You are invited to all of them. The links will be in the follow-up email you get tomorrow."

**Why the ecosystem credentials go here:** At the beginning, nobody cares about community. At the end, they are looking for it. This is where SDx.community and Anthropic events have maximum impact.

---

### 41:30 - 42:00 | The Last Line (30 seconds)

> "I started today with a question: What is YOUR version of building something that matters? Something that only becomes possible because of what you now know?"

[Look around the room. Make eye contact with 3-4 people.]

> "You have the tool. Go build it."

[Walk away from the front. Music comes back on. DO NOT say "any questions?" Let the moment end clean.]

---

## 8. Post-Session (42:00+)

| Time | Action |
|------|--------|
| 42:00 - 50:00 | Travis is available at the front for 1:1 questions. Informal. People who want to talk will come to you. Do not announce "Q&A" -- just be available. |
| 42:00 | Assistants hand out cards / flyers with course URL, community link, and QR code. |
| Same day, evening | Send the follow-up email (see Section 9). |

---

## 9. Follow-Up Email Template (Within 24 Hours)

**Subject:** Your First Solo Mission

**Body:**

Yesterday you processed files, synthesized folders, and watched Claude clone itself to analyze 8 things simultaneously.

Today, one task:

**Open your terminal. Type `claude`. Give it one file from your actual work and ask it for something useful.**

Then reply to this email and tell me what happened.

That is it. One file. One prompt. One reply.

---

**What you learned yesterday (your 4 skills):**

1. **File processing** -- point Claude at any file and tell it what you need
2. **Folder synthesis** -- point it at a folder and ask it to find patterns
3. **Parallel delegation** -- tell it to process many files at the same time
4. **Project memory** -- teach Claude who you are so it remembers your context

**What comes next (the full course):**

The full course takes you from what you did yesterday to building real applications, deploying them with shareable URLs, and setting up a permanent AI workflow for your actual job.

Sign up here: [COURSE-SIGNUP-URL] (open for 48 hours)

**Join the community:**

- SDx.community: [SDX-COMMUNITY-URL] -- where professionals share how they use AI
- Upcoming events in Orange County: [EVENTS-URL]

**One last thing:**

Remember the prompt you typed at the end of the workshop? The one you said you would use on Monday? Use it. Then tell me what happened.

Travis

---

## 10. Quick Reference Card

### The 5 Lines Travis Must Memorize

1. **The Hook:** "People don't care how AI can change the world until their world is changed by AI."
2. **The Jaw-Drop:** "Two hours of work. Twelve seconds." [Then silence.]
3. **The Impasse:** "Everything you have seen so far used files I prepared. Does this work on YOUR stuff? Let us find out."
4. **The Key Sentence:** "Everything you just did, you did by typing one English sentence into a terminal. That is the entire skill."
5. **The Closer:** "You have the tool. Go build it."

### The 4 Named Skills (Students Leave With These)

1. **File processing** -- point it at a file, tell it what you need
2. **Folder synthesis** -- point it at a folder, ask it to find patterns
3. **Parallel delegation** -- tell it to process many files at the same time
4. **Project memory** -- teach it who you are so it remembers

### The 3 Things That Must Be Ready Before the Workshop

1. **Pre-work email sent 48 hours before** with: installation instructions, verification request (screenshot reply), "bring ONE file" assignment
2. **1-2 technical assistants briefed** on their role: help stuck people so Travis never stops teaching
3. **Visible timer on screen** for every exercise. Non-negotiable. Use a phone timer app or a timer slide.

### The Pattern Every Exercise Follows

1. **Frame** (10 sec): "Here is the situation and why it matters"
2. **Demo** (60-90 sec): Travis does it live, narrating reasoning
3. **Do** (2-3 min): Students replicate with scaffolded prompt
4. **Name** (15 sec): "What you just did is called [SKILL NAME]"
5. **Reflect** (10 sec): "Why did that work?"
6. **Bridge** (10 sec): Transition to next exercise

---

## 11. Emergency Contingencies

### Contingency 1: Mass Setup Failure

**Trigger:** More than 5 people cannot get Claude Code running after the pre-session period.

**Response:**

> "If yours is not working yet, that is totally fine. Watch my screen and follow along. We will get you sorted during the first exercise. This happens at every workshop and nobody has ever been left behind."

Then: Assistants troubleshoot individuals while Travis continues teaching. Buddy system means stuck people can watch their partner's screen. DO NOT stop the session for troubleshooting. The flow is sacred.

### Contingency 2: The Bridge Falls Flat

**Trigger:** More than half the room did not bring a file AND the CLAUDE.md creation is not engaging them.

**Response:** Pivot everyone to a universal exercise.

> "Change of plans. Everyone is going to do this: tell Claude about a meeting you had this week. Just describe it in plain English -- who was there, what you talked about, what you decided. Then ask it to write the follow-up email you have been putting off. Go."

Everyone has had a meeting this week. Everyone has a follow-up email they should write. This requires no files, no preparation, and no decision-making. It is fail-proof and still creates a personal result.

### Contingency 3: Pacing Collapse -- Running Over Time

**Trigger:** You reach minute 15 and have not started Exercise 2.

**Response:** Compress Exercise 2 to 3 minutes (demo only, skip student replication). Use the recovered time for the Bridge. The Bridge is non-negotiable. The close is non-negotiable. Everything else flexes.

**The sacrifice order (what to cut first):**
1. Cut Exercise 2 student-do time (save 2 min)
2. Cut Exercise 3 entirely and narrate what they would have seen (save 5 min)
3. Cut pair share moments (save 1 min total)
4. NEVER cut the Bridge
5. NEVER cut the close

### Contingency 4: Claude Code API Outage

**Trigger:** Claude Code returns errors for everyone simultaneously.

**Response:**

> "Looks like we hit a traffic jam -- too many of us hitting the server at once. This actually happens sometimes when 30 people are all using it in the same room. Let me show you what the output looks like while we wait for it to clear."

Switch to pre-recorded screenshots or a video of the exercise completing. Continue the narrative. Check every 2 minutes if the API is back. If it does not recover within 5 minutes, run the rest of the session as a live demo with the audience watching your screen. Still do the Bridge -- have them describe what they would process and you demo it on their behalf for 2-3 volunteers.

### Contingency 5: One Person Derails the Room

**Trigger:** Someone asks a 3-minute question about pricing, or argues about AI ethics, or wants to debug their custom setup.

**Response:**

> "Great question. I want to give that the time it deserves -- let us connect right after the session. For now, I want to make sure everyone gets through Exercise [X]."

Redirect immediately. Be warm but firm. Post-session 1:1 time exists for exactly this purpose.

---

## 12. Exercise Assets to Create

These are the files that must be built and included in the workshop materials zip file. Students download them before or during the pre-session period.

### Directory Structure

```
claude-code-workshop/
|
|-- exercises/
|   |-- meeting-notes.md              # Exercise 1: Messy meeting notes
|   |-- feedback/                      # Exercise 2: Folder of feedback files
|   |   |-- feedback-sarah.md
|   |   |-- feedback-michael.md
|   |   |-- feedback-priya.md
|   |   |-- feedback-james.md
|   |   |-- feedback-elena.md
|   |-- projects/                      # Exercise 3: 8 project files for parallel demo
|   |   |-- project-alpha.md
|   |   |-- project-beta.md
|   |   |-- project-gamma.md
|   |   |-- project-delta.md
|   |   |-- project-epsilon.md
|   |   |-- project-zeta.md
|   |   |-- project-eta.md
|   |   |-- project-theta.md
|   |-- my-work/                       # Bridge: Empty folder for student's own files
|       |-- README.md                  # "Drop your file here"
|
|-- SETUP.md                           # Quick-reference setup instructions
|-- README.md                          # Workshop overview and instructions
```

### File Specifications

**meeting-notes.md (Exercise 1)**

Content: A realistic, messy meeting transcript. 400-600 words. Include:
- Typos and incomplete sentences
- Off-topic tangents
- Buried action items (at least 4)
- Decisions mentioned in passing, not clearly stated
- 3-4 participants referenced by first name
- Timestamps that are inconsistent
- A mix of strategic discussion and operational detail

Tone: Feels like someone typed frantically during a real meeting. Not AI-generated-feeling. Authentically messy.

Topic: Quarterly business review for a mid-size company. Universal enough that a PM, marketer, salesperson, or ops person would recognize it.

---

**feedback/ folder (Exercise 2) -- 5 files**

Content: Each file is feedback from a different stakeholder about the same project (a website redesign). 200-400 words each. Include:
- Different writing styles (one person is bullet-pointed, one writes paragraphs, one is terse)
- Overlapping themes across files (at least 3 common themes)
- Contradictory opinions on at least 2 topics
- Different levels of specificity (one person is vague, one is very detailed)
- Real-feeling names and roles

The synthesis should reveal clear patterns that would be hard to see reading files individually.

---

**projects/ folder (Exercise 3) -- 8 files**

Content: Each file is a project status update from a different initiative. 300-500 words each. Include:
- Project name, owner, status, key metrics
- Risks and blockers
- Recent accomplishments
- Next steps and timeline
- Budget status

These are used ONLY for Travis's live demo. Students do not process these themselves. They need to look impressive on screen when 8 agents are processing them simultaneously.

---

**my-work/ folder (Bridge)**

Content: Just a README.md that says:

```
# Your Work Goes Here

Drag any file from your real work into this folder.
Then ask Claude to help you with it.

Examples:
- Meeting notes you need to summarize
- A report you need to analyze
- Feedback you need to synthesize
- A document you need to improve

The command: claude "Read [your file] and [what you need]"
```

---

### Slides to Create

The workshop needs minimal slides. Travis's screen (terminal + output) is the primary visual. Slides are used only for:

1. **Pre-session setup instructions** (3 slides, see Section 3)
2. **Exercise prompts** -- one slide per exercise showing the command to type
3. **Bridge options** -- one slide showing Option A and Option B
4. **Cheat-sheet prompt** for the Bridge: `claude "Read [your file] and give me the 3 most important takeaways"`
5. **Close QR code** -- course signup URL
6. **Timer** -- visible countdown during each exercise

Total slides: approximately 8-10. Minimal text. Large font. The terminal IS the presentation.

---

## 13. Timing Summary

| Section | Start | End | Duration | Notes |
|---------|-------|-----|----------|-------|
| Pre-session setup | -15:00 | 0:00 | 15 min | Setup + buddy system |
| **ACT 1: The Hook** | 0:00 | 4:00 | 4 min | Dennis leads, hand raise at 0:30 |
| Setup verification | 4:00 | 5:00 | 1 min | Thumbs up + help signals |
| Zero friction first win | 5:00 | 6:00 | 1 min | `claude "what day is it?"` |
| **Exercise 1: File processing** | 6:00 | 12:00 | 6 min | Demo-then-do + reflection |
| **Exercise 2: Folder synthesis** | 12:00 | 17:00 | 5 min | Demo-then-do + pair share |
| **Exercise 3: Parallel delegation** | 17:00 | 22:00 | 5 min | DEMO ONLY (Travis) |
| **ACT 3: The Bridge** | 22:00 | 37:00 | 15 min | Personal files + CLAUDE.md + Monday prompt |
| **ACT 4: The Close** | 37:00 | 42:00 | 5 min | Without-Me test + group share + CTA |
| Post-session Q&A | 42:00 | 50:00+ | 8+ min | Informal, at the front |

**Active session: 42 minutes.**
**Flex buffer: 3 minutes** (built into Bridge and Exercise 2, can be compressed).
**Total room time: 57 minutes** (with pre-session).

### Energy Map

```
Time:   0    5    10   15   20   25   30   35   40
        |----|----|----|----|----|----|----|----|
Energy:  HIGH HIGH MED  HIGH MED  HIGH HIGH HIGH HIGH
         Hook Demo Ex1  Ex2  Ex3  BRDG BRDG Refl Close
```

No segment exceeds 6 minutes of the same modality. State changes happen every 3-5 minutes through transitions between watching, doing, sharing, and reflecting. The two dead zones from the original plan (8-minute setup and 10-minute parallel exercise) have been eliminated.

---

## Appendix A: The Emotional Arc

```
Minute 0:   WONDER     -- "People don't care how AI can change the world..."
Minute 1:   SURPRISE   -- Dennis the filmmaker built a website
Minute 2:   CURIOSITY  -- "I built all of it without a CS degree"
Minute 3:   ASPIRATION -- "What's YOUR version?"
Minute 5:   CONFIDENCE -- Zero friction first win (shared laugh)
Minute 6:   AMAZEMENT  -- Meeting notes transformed in 6 seconds
Minute 10:  PRIDE      -- "Why did that work? Because YOU told it what to do."
Minute 12:  CHALLENGE  -- "Can it handle five files at once?"
Minute 15:  COMPETENCE -- "I just synthesized a whole folder."
Minute 17:  AWE        -- 8 agents, 12 seconds, 2 hours of work
Minute 21:  TENSION    -- "Does this work on YOUR stuff?"
Minute 25:  DISCOVERY  -- Processing their own file
Minute 32:  EPIPHANY   -- "Holy crap, that would have taken me all day."
Minute 35:  OWNERSHIP  -- "Type the prompt you will use on Monday."
Minute 37:  BELIEF     -- "You have already done it three times."
Minute 42:  RESOLVE    -- "You have the tool. Go build it."
```

---

## Appendix B: What NOT to Do

1. **Do not say "any questions?" at the end.** It kills the closing energy. Questions happen in post-session 1:1 time.
2. **Do not show client logos during the intro.** The room will decide you are selling, not teaching.
3. **Do not mention SDx.community or Anthropic events in the intro.** Nobody cares about community until after they have experienced the tool.
4. **Do not foreshadow later exercises.** Never say "and it can ALSO do folders, agents, memory..." during Exercise 1. Progressive disclosure means they discover each capability fresh.
5. **Do not wait for 100% of the room before moving on.** If 80% are ready, go. Assistants handle the 20%.
6. **Do not let any exercise run open-ended.** Timer on screen for everything. When it hits zero, move on.
7. **Do not explain how Claude Code works technically.** They do not need to know about tokens, context windows, or API calls. They need to know it understands English and reads files.
8. **Do not apologize for the terminal.** Frame it as power, not difficulty: "This is where the magic happens."
9. **Do not skip the micro-reflections.** The 10-second "why did that work?" is the difference between learned capability and learned helplessness.
10. **Do not let the Bridge get less than 12 minutes.** It is the only segment that creates transfer to Monday. Everything else is expendable in comparison.

---

*This plan synthesizes Travis Johnson's design requirements, presentation coaching analysis (Duarte, Anderson, Robbins, Gallo, Sinek methodology), and learning science research (Sweller's Cognitive Load Theory, Keller's ARCS Model, Knowles' Andragogy, Ericsson's Deliberate Practice, Kounios & Beeman's Insight Research, Gollwitzer's Implementation Intentions). Every timing decision, script line, and structural choice is grounded in evidence.*

*The plan is designed to be executed as written. Travis can deviate from the script -- but the script is there so he never has to improvise under pressure.*
