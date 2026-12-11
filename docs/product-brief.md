# Little Ears — Product Brief

*Owner: product lead (me) · Stage: prototype · Last updated: December 2026*

## 1. Problem

Toddlers (roughly 2–4) love audio stories, and parents love a screen-free way to calm, entertain and prepare them. But:

- **Quality is uneven.** Much toddler audio is generic, loud, or aimed at older children.
- **The most useful stories are personal and don't exist off the shelf.** Social stories — short narratives that walk a child through a real situation (a doctor visit, sharing a toy, a new sibling, healing from a scrape) — work best when they use the child's name, people and routines, and are told the week it matters.
- **Making them by hand takes time parents don't have.** Writing, then recording a good read-aloud, is a whole evening.

## 2. Target user

**Primary (v1):** One parent of a 2-year-old (me). Building for a single family keeps the loop fast and the privacy surface tiny.

**Next:** Parents of 2–5-year-olds who already use audio stories and want personalized ones — especially for transitions and milestones.

**Listener:** The child. They never use the app directly; the parent presses play.

## 3. Jobs to be done

- *When my child is facing something new or hard,* help me give them a calm, concrete story about it, so they know what to expect.
- *When we're winding down or in the car,* give me a fresh story starring my child, so I'm not replaying the same three tracks.
- *Before my child hears anything,* let me read and change it, so I'm confident it's right for them.

## 4. v1 scope

**In**
| Area | Requirement |
|---|---|
| Profile | Child's first name, age, favorite things, important people. Set once, editable. |
| Create | Short typed prompt + mode (Social story / Adventure / Bedtime) + length (3–5 min). |
| Cast | Parent picks 1–3 characters besides the narrator (often the child's choice: trucks, animals, toys), each with a name and its own voice. Only the parent enters them. |
| Story format | Written as a script: narrator plus the chosen characters. |
| Review gate | Read the full story; edit any line; regenerate; **approve** before audio is made. |
| Voices | A distinct voice per character. Free TTS to start, behind a swappable interface. |
| Listen | Play in a phone browser with simple, big controls. |
| Library | Approved stories saved for replay; mark favorites. |
| Offline | Saved stories playable without signal (installable web app). |

**Out (for now)**
Spoken prompts · premium/cloned voices · multiple families or accounts · sharing · child-facing UI · smart speakers · monetization.

## 5. Safety and trust

- **Parent approval is mandatory.** No audio exists for unapproved text.
- **Age-tuned writing rules** in the generation prompt: short sentences, repetition, concrete words, reassuring resolution, no peril, no frightening imagery, no brand characters.
- **Social stories follow a supportive pattern:** describe the situation, what the child might feel, what will happen, what helps, a reassuring ending.
- **Minimal child data:** first name, age and preferences only. No photos, no voice recordings of the child, no location.
- **Parent-only tool** keeps v1 clear of child-directed data collection. Any future feature where a child interacts directly, or a parent voice clone, needs a privacy and consent review first.

## 6. Success metrics (prototype)

| Question | Signal |
|---|---|
| Is it worth listening to? | Child asks for the same story again (replays per story) |
| Is it trustworthy? | % of stories approved without heavy edits |
| Is it fast enough? | Time from prompt to approved audio under 2 minutes |
| Does it fit real life? | Stories created per week without forcing it |

## 7. Open questions

1. What's the right length for a 2-year-old in practice — does 3–5 minutes hold attention, or do shorter stories get more replays?
2. How much do character voices add versus one great narrator?
3. Do social stories need a fixed structure, or does a looser format work as well?
4. Is the parent's own (cloned) voice a delight or uncanny? What consent and safety model would it need?
5. Where's the line between "personalized" and "too much information about my child"?

## 8. Plan

| Version | Goal |
|---|---|
| v0.1 | Clickable prototype to feel the flow (sample stories, in-browser voices) |
| v0.2 | Real generation with the Claude API, deployed on Cloudflare |
| v0.3 | Server-side audio in R2, offline playback |
| v0.4 | Premium voices behind the same interface |
