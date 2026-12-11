# CLAUDE.md — working agreement

Instructions for the AI coding agent working on Little Ears.

## About the owner
I'm a product leader learning agentic coding. I review every change. Explain your work in plain English — what changed, why, and what I should check — as if writing for a smart PM, not an engineer.

## How we work
- **One feature per pull request.** Small, reviewable, with a summary: *What · Why · How to test · Anything risky.*
- **Never push straight to `main`.** I merge.
- **Readable history.** Commit messages say what changed and why.
- **Ask before** adding a paid service, a new dependency, or anything that stores new data about children.

## Product rules that are never broken
- **No audio is generated for a story that isn't `approved`.** Enforce on the server.
- **Age-appropriate writing:** short sentences, repetition, concrete words, gentle pacing, reassuring endings, no peril, no scary imagery, no brand or copyrighted characters.
- **Minimal child data:** first name, age, favorites, important people. Nothing else.
- **Secrets never go in the repo.** Use Cloudflare secrets (`wrangler secret put`).

## Stack
Cloudflare Workers (app + API) · D1 (data) · R2 (audio) · Claude API (stories) · swappable TTS module (voices). See `docs/architecture.md`.

## Conventions
- TypeScript in the Worker; plain HTML/CSS/JS on the front-end until there's a reason for a framework.
- Keep the voice provider behind `speak(text, voice)`.
- Update `docs/` when a decision changes.
