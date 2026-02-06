# Learning Science Critique: Claude Code 1-Hour Workshop

**Date:** 2026-02-05
**Author:** Atlas (Principal Software Architect / Learning Design Analysis)
**Subject:** Evidence-based critique and improvement plan for a 42-minute Claude Code workshop targeting non-technical professionals

**Research Foundations:** Cognitive Load Theory (Sweller), ARCS Motivation Model (Keller), Andragogy (Knowles), Deliberate Practice (Ericsson), Learning How to Learn (Oakley), Insight Research (Kounios & Beeman)

---

## Table of Contents

1. [Cognitive Load Management](#1-cognitive-load-management)
2. [The "No One Left Behind" Constraint](#2-the-no-one-left-behind-constraint)
3. [Progressive Disclosure Done Right](#3-progressive-disclosure-done-right)
4. [Transfer of Learning](#4-transfer-of-learning)
5. [The Epiphany Design](#5-the-epiphany-design)
6. [Motivation Architecture (ARCS Analysis)](#6-motivation-architecture-arcs-analysis)
7. [Risk: Learned Helplessness](#7-risk-learned-helplessness)
8. [Revised Timing Recommendation](#revised-timing-recommendation)
9. [The Single Most Important Sentence](#the-single-most-important-sentence-in-the-workshop)
10. [Sources](#sources)

---

## Current Run-of-Show (Baseline)

| Minutes | Segment | Description |
|---------|---------|-------------|
| 0-4 | Hook + Credibility | Dennis the filmmaker, AuraPath clients, Baptize the World |
| 4-5 | Setup Verification | 1 min, pre-work already done |
| 5-11 | Exercise 1 | Process messy meeting notes (demo-then-do pattern) |
| 11-17 | Exercise 2 | Synthesize a folder of feedback files |
| 17-25 | Exercise 3 | Parallel agents on 8 project files (jaw-dropper) |
| 25-38 | THE BRIDGE | Students use their own file OR create personal CLAUDE.md |
| 38-42 | Close | Callback, course teaser, CTA |

---

## 1. Cognitive Load Management

### The Research Baseline

Sweller's cognitive load theory identifies three types of load: **intrinsic** (the inherent difficulty of the material), **extraneous** (load imposed by poor instructional design), and **germane** (load devoted to building mental schemas). For a 42-minute active session with non-technical adults, the research is clear: working memory holds approximately 4 (plus or minus 1) novel chunks simultaneously, not the old "7 plus or minus 2" which has been revised downward.

**Optimal number of NEW concepts for this audience and duration: 3-4 maximum.**

### Current Concept Count Assessment

| Exercise | New Concepts Introduced |
|----------|------------------------|
| Ex 1 (min 5-11) | Terminal interaction, natural language prompting, file processing, @ symbol |
| Ex 2 (min 11-17) | Folder synthesis, multi-file analysis |
| Ex 3 (min 17-25) | Parallel agents, task delegation, simultaneous processing |
| Bridge (min 25-38) | Personal application, CLAUDE.md persistent memory |

**Verdict: You are at 4 major concepts, which is at the ceiling.** The danger zone is Exercise 1, which smuggles in 3-4 sub-concepts simultaneously. A non-technical person is processing "I am in a terminal," "I can type natural language," "it reads my files," and "the @ symbol references things" all at once. That is potentially overwhelming before they have a single success experience.

### Specific Recommendations

#### A. Split Exercise 1 into a "Zero Friction First Win" (60-90 seconds) followed by the real exercise

Before you demo messy meeting notes, have the room do the absolute simplest possible interaction. Something like:

> "Type this exactly: `claude 'what day of the week is it?'`"

This accomplishes three things: (1) their first terminal interaction succeeds with zero file complexity, (2) it proves the tool understands natural language, and (3) it gives you a shared laugh when 50 people see the same answer. This takes 60 seconds and eliminates the compound novelty problem in Exercise 1.

#### B. Use the "Worked Example Effect" for Exercise 1 proper

Cognitive load research shows that novices learn better from studying worked examples than from problem-solving. Your demo-then-do pattern is correct, but the demo needs to be more than screen-sharing. Narrate your thought process aloud: "I have messy notes. I want structured action items. So my prompt is going to tell Claude what I have and what I want." This makes the *reasoning* visible, not just the *action*.

#### C. Exercise 3 (Parallel Agents) is the highest-load moment. Protect it.

The jump from "one folder" to "8 files processed simultaneously by parallel agents" is the steepest cognitive cliff. Two mitigations:

1. **Pre-announce the pattern before they see it**: "What you are about to see is the single most jaw-dropping thing Claude Code can do. It is going to clone itself and process 8 things at the same time. Just watch this first one." Advance organizers reduce intrinsic load by 20-30% according to Mayer's research.

2. **Make Exercise 3 demo-only, not demo-then-do.** At minute 17-25, have them WATCH you process 8 files in parallel while their jaws drop, then ask them to process just 3-4 files from their own work or from a provided set. Reducing the scope of their hands-on replication preserves the awe while cutting extraneous load.

---

## 2. The "No One Left Behind" Constraint

### The Core Tension

In any mixed-ability technical workshop, you face what Clark and Mayer call the "expertise reversal effect": instructional techniques that help novices actively harm experts, and vice versa. Detailed step-by-step guidance that helps the bottom 10% feels patronizing to the top 10%.

### Techniques That Serve Both Ends

#### A. "Completion Problems" Instead of Open Problems

Instead of "now you try it," give participants a partially completed prompt and ask them to finish it. Example for Exercise 1:

> On your screen you will see: `claude "Read the file meeting-notes.md and _______________"`
> "Fill in what you want Claude to do with those notes."

The bottom 10% gets scaffolding (the prompt structure is given). The top 10% can ignore the scaffold and write their own prompt from scratch. Both succeed. Both learn. This is one of the most robust findings in CLT research.

#### B. The "Speed Lane" Technique

After each exercise, add one sentence: "If you finished early, try asking Claude to do the same thing but in a different format, like a table or an email." This gives fast finishers something to do that deepens the same concept rather than introducing new ones. It costs zero extra time because it only activates for people who are ahead.

#### C. Visible "Help Signals"

Tell the room at minute 4: "If at any point something does not work, raise your hand and say 'stuck.' My team will come help you. Do not sit there staring at an error for 2 minutes. Two minutes of confusion becomes 20 minutes of falling behind." This explicit permission to ask for help is critical. Research on learned helplessness shows that the perception of available support is as important as the support itself.

#### D. Strategic Pairing

If logistics allow, seat people in pairs. Not for pair programming, but for the "check your neighbor" effect. After Exercise 1, say: "Turn to the person next to you. Did you both get a result? If one of you got stuck, help them catch up. You have 30 seconds." This catches the bottom 5% before they are lost, costs 30 seconds, and creates social bonds that improve the rest of the session.

---

## 3. Progressive Disclosure Done Right

### What Should Be VISIBLE vs. HIDDEN at Each Stage

| Minute | VISIBLE (Student Knows) | HIDDEN (Deliberately Withheld) |
|--------|------------------------|-------------------------------|
| 0-4 | "This tool lets you talk to AI in your terminal" | Everything about how it works |
| 5-11 | "You can point it at a file and ask it to do things" | Folders, agents, CLAUDE.md, commands, the @ symbol details |
| 11-17 | "You can point it at a FOLDER of files" | Agents, CLAUDE.md, commands |
| 17-25 | "It can clone itself and process many things at once" | CLAUDE.md, commands, customization |
| 25-38 | "You can teach it about YOU so it remembers" | Advanced features, MCP, skills |

**The critical discipline**: Never mention agents before minute 17. Never mention CLAUDE.md before minute 25. When you demonstrate file processing in Exercise 1, do NOT say "and it can also do folders, and it can also run agents, and..." That forward-referencing creates extraneous cognitive load. The existing courses (CC4E and CC4PMs) do this well with their lesson-by-lesson CLAUDE.md scripts, but in a compressed live format, the temptation to foreshadow is stronger.

**One exception to the "no foreshadowing" rule**: At the END of Exercise 2 (minute 16-17), you can say: "You just processed 5 files. What if I told you Claude could process 50 files at the same time?" This is a **cliffhanger**, not a preview. It creates anticipation (Keller's Attention) without adding cognitive load because you have not explained how.

### The "Zoom-In Zoom-Out" Pattern

Each exercise should follow this micro-structure:

1. **Frame** (10 seconds): "Here is the situation and why it matters"
2. **Demo** (60-90 seconds): Travis does it live, narrating the reasoning
3. **Do** (90-120 seconds): Students replicate with scaffolded prompt
4. **Name** (15 seconds): "What you just did is called [X]. You will use this when [Y]."
5. **Bridge** (10 seconds): "Now imagine if we could also..."

The "Name" step is critical and currently missing from the run-of-show. Naming a concept creates a retrievable chunk in long-term memory. If students leave knowing the names "file processing," "folder synthesis," "parallel agents," and "project memory," they have four mental hooks to hang future learning on.

---

## 4. Transfer of Learning

### The Research Problem

Thorndike's "identical elements theory" and its modern descendants tell us that transfer is proportional to the similarity between the learning context and the application context. Your workshop's exercise files are pre-built; participants' Monday morning files are not. The gap between "I processed a demo file in a workshop" and "I opened my terminal and processed my own file" is where transfer dies.

### Techniques That Maximize Monday Usage

#### A. The Bridge Is Your Entire Transfer Mechanism. Protect It at All Costs.

The 13-minute Bridge (minutes 25-38) is the single most important segment of the entire workshop for transfer. This is not hyperbole. Everything before the Bridge is "learning." The Bridge is where learning becomes "doing." If you cut time from anywhere, cut it from Exercises 1-3, never from the Bridge.

**Current risk**: 13 minutes sounds like a lot, but consider: students need to (1) choose what to work on, (2) figure out how to frame it as a Claude Code task, (3) actually execute it, and (4) see a result. That is 4 steps. If any step takes longer than expected, they run out of time before the payoff.

#### B. Reduce Bridge Decision Fatigue

Give students exactly TWO options, not a menu:

> "Option A: You brought a file. Drop it into your folder and ask Claude to process it. Option B: You did not bring a file. Create a CLAUDE.md that describes who you are and how you work."

Two options. Not three. Not "you can do anything you want." Decision paralysis is the enemy of transfer. The paradox of choice research (Schwartz, 2004) shows that more options reduce action.

#### C. The "Monday Morning Prompt"

In the last 2 minutes of the Bridge, have everyone type (but not send) a prompt they will use on Monday. Literally: "Type the prompt you will send Claude on Monday morning. Do not hit enter. Just type it." This is an implementation intention (Gollwitzer, 1999), which doubles the probability of follow-through compared to goal intentions alone. Research shows that specifying when, where, and how you will perform a behavior dramatically increases the likelihood of doing it.

#### D. The "Screenshot Your Win" Moment

When students get a result from their own file in the Bridge, tell them: "Take a screenshot of that result right now. Text it to yourself. That is your proof that this works on YOUR stuff." This creates an external trigger for Monday.

---

## 5. The Epiphany Design

### How "Aha Moments" Actually Work (Neuroscience)

Insight research (Kounios and Beeman, 2009) shows that "aha moments" require three conditions:

1. **An impasse**: The learner hits a gap between expectation and reality
2. **Restructuring**: The learner's mental model reorganizes
3. **The "pop"**: The new model suddenly resolves the impasse

You cannot *force* an aha moment. But you can **set the conditions**.

### Is the Bridge in the Right Place?

**Yes, but for a different reason than you might think.** The Bridge is correctly placed not because it is the climax, but because Exercises 1-3 create the necessary *impasse*. Here is the psychological sequence:

- Exercise 1: "Oh, it can read my files." (Surprise, but no impasse)
- Exercise 2: "Oh, it can read a whole folder." (Growing surprise)
- Exercise 3: "Oh, it can process 8 things simultaneously." (Awe, but still: "This is cool for demo files")
- **THE IMPASSE**: "But does this work on MY stuff?" (This is the gap)
- Bridge: Student processes their own file. **THE POP**: "This actually works on my real work."

The epiphany is not "Claude Code is powerful." The epiphany is "Claude Code is powerful *for me*." That requires personal material. Your instinct to have them bring one file is exactly right.

### Is 13 Minutes Enough?

It is tight but viable IF you reduce decision time (see 4B above). The actual processing takes 60-90 seconds. The epiphany happens in the first result. So you need approximately:

- 1 minute: Framing and choosing
- 2 minutes: Setting up (dropping file in, typing prompt)
- 2 minutes: Claude processes and returns result
- 1 minute: "Holy crap" reaction and screenshot
- 4-5 minutes: Second iteration or CLAUDE.md creation
- 2 minutes: Monday morning prompt exercise

That is 12-13 minutes. It works, but there is no slack. My recommendation: **steal 2 minutes from Exercise 3** (make it demo-only, not demo-then-do) and give those 2 minutes to the Bridge. A 15-minute Bridge with a 6-minute Exercise 3 is better for transfer than the reverse.

### Improving the "Pre-Bridge" Emotional Arc

Add one line between Exercise 3 and the Bridge that creates the impasse explicitly:

> "Everything you have seen so far used files I prepared. Now the question is: does this work on YOUR stuff? Let us find out."

This single sentence reframes the entire workshop from "watching a demo" to "testing a hypothesis about my own life." It is the emotional hinge.

---

## 6. Motivation Architecture (ARCS Analysis)

### Section-by-Section ARCS Rating and Improvements

#### Minutes 0-4: Hook + Credibility

**Current Scores: Attention=9, Relevance=7, Confidence=4, Satisfaction=3**

- **Attention**: Strong. Dennis the filmmaker, Baptize the World, and AuraPath are attention-grabbing narratives.
- **Relevance**: Moderate. These are Travis's stories, not the audience's stories. The audience is thinking "but I am not a filmmaker."
- **Confidence**: Low. The audience has not done anything yet. They have no evidence they can do this.
- **Satisfaction**: N/A (too early).

**Improvement**: Add one sentence that bridges from YOUR stories to THEIR potential: "Dennis is a filmmaker. The AuraPath team are therapists. Neither of them are technical. Neither are you. And that is exactly the point." This line converts the stories from "look what I can do" to "look what people like you can do."

#### Minutes 5-11: Exercise 1 - Single File Processing

**Current Scores: Attention=7, Relevance=8, Confidence=6, Satisfaction=8**

- **Attention**: Good. First hands-on experience is inherently engaging.
- **Relevance**: Strong. Meeting notes are universally relatable.
- **Confidence**: Moderate. If it works, great. If it errors, confidence craters.
- **Satisfaction**: Strong. Seeing a messy file turn into structured output is viscerally satisfying.

**Improvement for Confidence**: Before the exercise, say: "This is going to work on the first try. Claude Code is designed to understand natural language. You literally cannot mess this up." This is not technically true (they could have setup issues), but the framing reduces anxiety and the setup verification at minute 4-5 catches most technical failures.

#### Minutes 11-17: Exercise 2 - Folder Synthesis

**Current Scores: Attention=6, Relevance=7, Confidence=8, Satisfaction=7**

- **Attention**: Moderate. The novelty has worn off. "It reads files" is no longer surprising. "It reads a folder" is iterative, not dramatic.
- **Relevance**: Good. Multi-file synthesis maps to real work.
- **Confidence**: High. They have already succeeded once.
- **Satisfaction**: Good but diminishing.

**Improvement for Attention**: Frame Exercise 2 as a *challenge*, not a continuation: "Exercise 1 was one file. Here is the question: can it handle FIVE files at once and find the patterns across all of them? Let us test that." Posing it as a question (perceptual arousal in Keller's taxonomy) re-engages curiosity.

#### Minutes 17-25: Exercise 3 - Parallel Agents

**Current Scores: Attention=10, Relevance=6, Confidence=5, Satisfaction=9**

- **Attention**: Maximum. Parallel agents is genuinely jaw-dropping.
- **Relevance**: Lower than it should be. "8 project files" is abstract unless connected to their work.
- **Confidence**: Drops. The complexity jump makes people feel "I could never set this up myself."
- **Satisfaction**: Very high IF it works.

**Critical Improvement for Confidence and Relevance**: Immediately after the jaw-drop, say: "The prompt I used was one sentence: 'Use agents to analyze each file in this folder and combine the findings.' That is the entire command. One sentence." This closes the confidence gap by showing the complexity is in the tool, not in the user.

#### Minutes 25-38: The Bridge

**Current Scores: Attention=7, Relevance=10, Confidence=7, Satisfaction=10**

- **Attention**: Moderate. The spectacle phase is over; now it is personal work.
- **Relevance**: Maximum. This is their own stuff.
- **Confidence**: Varies wildly by individual.
- **Satisfaction**: Maximum IF they get a result on their own file.

**Improvement for Confidence**: Provide a "cheat sheet" prompt they can see on screen:

> `claude "Read [your file] and give me the 3 most important takeaways"`

This reduces the "blank page" problem. They can use it verbatim or modify it. The scaffold is available but not mandatory.

#### Minutes 38-42: Close

**Current Scores: Attention=5, Relevance=6, Confidence=6, Satisfaction=7**

- **Attention**: Fatigue sets in. This is the weakest attention moment.
- **Relevance**: Moderate. Course teaser may feel like a sales pitch.
- **Satisfaction**: Good if they carry the Bridge glow, poor if they did not finish.

**Improvement**: Use the close for a **group share** rather than a pitch. "Who got a result on their own file that surprised them? Raise your hand and tell me in one sentence what Claude did." This leverages social proof (seeing peers succeed) and ends on collective satisfaction rather than a CTA. Move the CTA to a follow-up email.

---

## 7. Risk: Learned Helplessness

### The Mechanism

Learned helplessness in technical workshops follows a specific pattern:

1. Student follows instructions step by step
2. Everything works because the instructions are precise
3. Student attributes success to the instructions, not to themselves
4. Student leaves unable to recreate without instructions
5. Student attempts once at home, hits a small obstacle, concludes "I guess I need the workshop to do this"
6. Student never opens the tool again

This is the single greatest risk to your workshop. And your existing courses actually make it MORE likely because the CLAUDE.md-scripted lessons are so well-scaffolded that students can succeed without understanding.

### Prevention Techniques

#### A. The "Why Did That Work?" Micro-Reflection

After each exercise, ask one question: "Why did that work? What did you tell Claude that made it give you what you wanted?" Force 10 seconds of reflection. Do not answer for them. Let 2-3 people say it aloud. This shifts attribution from "the tool is magic" to "I gave it good instructions."

This is what Ericsson calls "deliberate practice with reflection." The exercise itself is not enough. The reflection on the exercise is what builds transferable skill.

#### B. The "What Would You Change?" Variation

In Exercise 2, after they get a result, say: "Now change one thing about your prompt. Ask for a different format, or a different focus, or add a constraint. See what changes." This takes 30 seconds and proves that THEY control the output. The tool is responsive to THEIR decisions. This is the antidote to helplessness: evidence of personal agency.

#### C. Name the Transferable Skill, Not the Tool Feature

Instead of: "You just learned how to use parallel agents."
Say: "You just learned how to break a big task into parallel pieces and delegate them. Claude Code is one way to do that. The SKILL is task decomposition."

This frames the learning as a human capability (task decomposition) that they now have, not a tool feature they were shown. When they encounter a pile of documents on Monday, they will think "I should decompose this into parallel tasks" rather than "I need to remember which button to press."

#### D. The "Without Me" Test

At the very end, before the close, say: "Here is the test of whether this workshop worked. On Monday, without me, without these slides, without this room: can you open your terminal, type 'claude', and give it a task? That is the only thing that matters. And you have already done it three times in the last 30 minutes." This reframes the workshop experience as *evidence of their own capability*.

#### E. The Follow-Up "First Solo" Challenge

In the follow-up email (which should go out within 24 hours), include exactly ONE task: "Open Claude Code and ask it to do something with one file on your computer. Reply to this email and tell me what happened." This creates accountability, a defined next action, and social pressure to follow through. Research on implementation intentions shows that specificity dramatically increases follow-through rates.

---

## Revised Timing Recommendation

Based on all of the above, here is the recommended adjustment to the run-of-show:

| Segment | Current | Recommended | Change |
|---------|---------|-------------|--------|
| Hook + credibility | 0-4 (4 min) | 0-4 (4 min) | Add "people like you" bridge line |
| Setup verification | 4-5 (1 min) | 4-5 (1 min) | No change |
| Zero-friction first win | -- | 5-6 (1 min) | **NEW**: `claude "what day is it?"` |
| Exercise 1: Single file | 5-11 (6 min) | 6-12 (6 min) | Add worked example narration + "why did that work?" |
| Exercise 2: Folder synthesis | 11-17 (6 min) | 12-17 (5 min) | Trim 1 min; add "change one thing" variation |
| Exercise 3: Parallel agents | 17-25 (8 min) | 17-22 (5 min) | Demo only, no student replication. "One sentence" confidence line |
| THE BRIDGE | 25-38 (13 min) | 22-37 (15 min) | +2 minutes. Two options only. Monday prompt. Screenshot. |
| Close | 38-42 (4 min) | 37-42 (5 min) | Group share replaces pitch. "Without me" test. CTA moved to email. |

**Net effect:** Bridge gets 2 extra minutes (from 13 to 15), close gets 1 extra minute. Exercise 3 gives up 3 minutes by becoming demo-only. Exercise 2 gives up 1 minute by tightening.

### Key Structural Changes Summarized

1. **Added**: Zero-friction first win (1 min) before Exercise 1
2. **Added**: "Why did that work?" micro-reflection after each exercise (10 sec each)
3. **Added**: "What would you change?" variation in Exercise 2 (30 sec)
4. **Changed**: Exercise 3 from demo-then-do to demo-only (saves 3 min)
5. **Added**: Impasse sentence between Exercise 3 and Bridge
6. **Added**: Monday Morning Prompt exercise in Bridge (2 min)
7. **Added**: Screenshot Your Win moment in Bridge (30 sec)
8. **Changed**: Close from pitch to group share + "Without Me" test
9. **Moved**: CTA from close to follow-up email

---

## The Single Most Important Sentence in the Workshop

If there is one line that maximizes transfer, prevents learned helplessness, and creates the conditions for epiphany, it is this:

> **"Everything you just did, you did by typing one English sentence into a terminal. That is the entire skill."**

This sentence, delivered after the Bridge (around minute 36), accomplishes four things simultaneously:

1. **Reduces perceived complexity** to one action (type a sentence)
2. **Attributes success to the student** (YOU did this)
3. **Names the transferable skill** (writing good prompts in natural language)
4. **Eliminates the "I need to remember all the steps" fear** (there is one step)

---

## Quick-Reference: Script Lines to Add

These are the specific sentences recommended for insertion at key moments:

| When | Line |
|------|------|
| Min 3 (end of hook) | "Dennis is a filmmaker. The AuraPath team are therapists. Neither of them are technical. Neither are you. And that is exactly the point." |
| Min 4 (setup) | "If at any point something does not work, raise your hand and say 'stuck.' Do not sit there staring at an error for 2 minutes." |
| Min 6 (before Ex 1) | "This is going to work on the first try. You literally cannot mess this up." |
| Min 10 (after Ex 1) | "Why did that work? What did you tell Claude that made it give you what you wanted?" |
| Min 12 (before Ex 2) | "Exercise 1 was one file. Here is the question: can it handle five files at once and find the patterns? Let us test that." |
| Min 16 (after Ex 2) | "Now change one thing about your prompt. Different format, different focus. See what changes." |
| Min 17 (cliffhanger) | "You just processed 5 files. What if I told you Claude could process 50 files at the same time?" |
| Min 17 (before Ex 3) | "What you are about to see is the single most jaw-dropping thing Claude Code can do. Just watch." |
| Min 21 (after Ex 3) | "The prompt I used was one sentence. That is the entire command. One sentence." |
| Min 22 (impasse) | "Everything you have seen so far used files I prepared. Now the question is: does this work on YOUR stuff? Let us find out." |
| Min 22 (Bridge start) | "Option A: You brought a file. Drop it in and ask Claude to process it. Option B: Create a CLAUDE.md that describes who you are." |
| Min 34 (Bridge end) | "Take a screenshot of that result right now. Text it to yourself." |
| Min 35 (Monday prompt) | "Type the prompt you will send Claude on Monday morning. Do not hit enter. Just type it." |
| Min 36 (key sentence) | "Everything you just did, you did by typing one English sentence into a terminal. That is the entire skill." |
| Min 37 (Without Me test) | "On Monday, without me, without this room: can you open your terminal, type 'claude', and give it a task? You have already done it three times." |
| Min 38 (group share) | "Who got a result on their own file that surprised them? One sentence: what did Claude do?" |

---

## Follow-Up Email Template (Send Within 24 Hours)

Subject: Your First Solo Mission

Body:

Yesterday you processed files, synthesized folders, and watched Claude clone itself to analyze 8 things simultaneously.

Today, one task:

**Open your terminal. Type `claude`. Give it one file from your actual work and ask it for something useful.**

Then reply to this email and tell me what happened.

That is it. One file. One prompt. One reply.

(If you want to go further, here is the full course: [LINK])

---

## Sources

- Keller, J.M. (2010). *Motivational Design for Learning and Performance: The ARCS Model Approach*. Springer. [Overview](https://elearningindustry.com/arcs-model-of-motivation) | [ISU Textbook Chapter](https://isu.pressbooks.pub/thuff/chapter/kellers-arcs-model-of-motivational-design/)
- Knowles, M. (1984). *Andragogy in Action*. Jossey-Bass. [InstructionalDesign.org Summary](https://www.instructionaldesign.org/theories/andragogy/) | [eLearning Industry Overview](https://elearningindustry.com/the-adult-learning-theory-andragogy-of-malcolm-knowles)
- Sweller, J. (2011). *Cognitive Load Theory*. Springer.
- Clark, R.C. & Mayer, R.E. (2016). *e-Learning and the Science of Instruction*. Wiley.
- Ericsson, K.A. (2016). *Peak: Secrets from the New Science of Expertise*. Houghton Mifflin.
- Oakley, B. (2014). *A Mind for Numbers*. TarcherPerigee.
- Kounios, J. & Beeman, M. (2009). "The Aha! Moment: The Cognitive Neuroscience of Insight." *Current Directions in Psychological Science*, 18(4), 210-216.
- Gollwitzer, P.M. (1999). "Implementation Intentions: Strong Effects of Simple Plans." *American Psychologist*, 54(7), 493-503.
- Schwartz, B. (2004). *The Paradox of Choice*. Ecco.
- Mayer, R.E. (2009). *Multimedia Learning*. Cambridge University Press.
