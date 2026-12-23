# Little Ears

**Personalized audio stories for toddlers — written with a parent, approved by a parent, voiced by a cast of characters.**

Little Ears turns a short parent prompt ("Sam is nervous about the doctor tomorrow") into a 3–5 minute audio story starring their child, with a narrator and character voices. Nothing plays until a parent has read and approved it.

> Status: **Prototype v0.15** — clickable front-end with sample stories and in-browser voices. Real story generation and hosted audio come next (see [Roadmap](#roadmap)).

---

## Why this exists

I'm a product leader and the parent of a 2-year-old who lives for audio stories. Two problems kept coming up:

1. **Good toddler audio is scarce.** Most of what's out there is either generic, overstimulating, or made for older kids.
2. **The stories I actually need don't exist.** "We're going to the dentist." "Your friend wants a turn." "Your knee will heal." Those are *social stories* — short, calm narratives that help a young child understand a moment in their life. They work best when they're about *this* child, *this* week.

Generative AI can write and voice these well, but a parent has to stay in control. Little Ears is built around that principle.

## How it works (v1)

```
Parent sets up a profile  →  types a prompt + picks a mode  →  reviews, edits or regenerates
        →  approves  →  audio is created  →  saved to the library for endless replays
```

| Mode | What it's for |
|---|---|
| **Social story** | Milestones and new situations: sharing, doctor visits, a new sibling, healing from a boo-boo |
| **Adventure** | Imaginative fun starring the child, their favorite animals and toys |
| **Bedtime** | Slow, repetitive, calming wind-down stories |

## Product principles

- **Parent approval is a hard gate.** Text is reviewed before any audio exists. A child never hears an unreviewed story. *In the current prototype the gate is simulated in the browser; real server-side enforcement arrives with v0.2, when there is a server.*
- **Built for the age, not just "kid-friendly."** Short sentences, repetition, concrete words, gentle pacing, no scary turns.
- **Personal beats generic.** The child's name, people and favorite things make the story land.
- **Swappable voice layer.** Start with free voices; swap in premium voices (e.g. ElevenLabs) without a rebuild.
- **Minimal data about children.** v1 is a parent-only tool, stores only what's needed (first name, age, favorites), and is private to one family.

## Try the prototype

Open [`prototype/index.html`](prototype/index.html) in a browser (best on a phone). The prototype uses sample stories in place of AI generation and your device's built-in voices for narration, so it runs with no accounts or keys.

## Run it locally (v0.2)

```
npm install
npm run dev        # serves the prototype and the API at http://localhost:8787
```

Check the server is alive at `/api/health`.

Run the tests with `npm test`. For local API work, put `APP_PASSCODE=anything` in a `.dev.vars` file (it is git-ignored).

## Docs

- [Product brief](docs/product-brief.md) — problem, users, v1 scope, success metrics, open questions
- [Architecture](docs/architecture.md) — how Claude, Cloudflare and GitHub fit together, and why
- [Review team](docs/agents.md) — six specialist AI reviewers (safety, child development, story editing, design, portfolio) and how they're tested
- [CLAUDE.md](CLAUDE.md) — working agreement for the AI coding agent that builds this

## Stack

*Planned design. Only the front-end prototype exists today; the Worker, D1, R2 and Claude API pieces arrive in v0.2 and v0.3.*

| Layer | Choice | Why |
|---|---|---|
| App + API | Cloudflare Workers | Free tier, global, one deploy for front-end and back-end |
| Data | Cloudflare D1 (SQL) | Profiles and story text |
| Audio files | Cloudflare R2 | Cheap storage, free egress |
| Story writing | Claude API | Story quality and reliable age-appropriate tone |
| Voices | Free TTS → ElevenLabs | Prove the flow free, upgrade the magic later |
| Build | Claude Code + GitHub | One feature per pull request, reviewed and merged by me |

## Roadmap

- [x] **v0.1** Clickable prototype: profile, modes, review/edit/approve gate, character voices, library
- [x] **v0.15** Parent picks 1–3 characters (name, kind, voice) and can paste in a story written elsewhere; both still go through the approval gate
- [ ] **v0.2** (next) Real story generation with the Claude API, deployed on Cloudflare Workers
- [ ] **v0.3** Server-side audio (Workers AI TTS) stored in R2, offline playback (installable web app)
- [ ] **v0.4** Premium character voices (ElevenLabs) behind the same voice interface
- [ ] **Later** Spoken prompts, parent's own voice (with explicit consent), sharing with family

## How this is built

This project is also my hands-on exploration of **agentic coding**. An AI agent (Claude) writes the code; I act as product owner and reviewer. Every change lands as a pull request with a plain-English summary, and nothing merges without my review. The commit history is meant to be readable as the story of how the product was built.

A small team of specialist AI reviewers (a producer who leads, plus safety, child development, story editing, design and portfolio) checks the work before it reaches me. They advise; I decide. See [the review team](docs/agents.md).
