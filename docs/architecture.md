# Architecture

How Little Ears is built, and why. Written for a reader who is product-minded rather than an engineer.

## The big picture

```
 Parent's phone (browser)
        │
        ▼
 Cloudflare Worker  ──────►  Claude API         (writes the story script)
   (the app + API)  ──────►  Text-to-speech     (voices each line)
        │
        ├──► D1  (SQL database: profile, story text, approvals)
        └──► R2  (file storage: audio)
```

One Cloudflare Worker serves both the web page and the small API behind it. Keeping it in one place means one deploy, one set of logs, and no servers to manage.

## The flow of a story

1. **Prompt.** The parent types a prompt and picks a mode. The Worker loads the child's profile from D1.
2. **Write.** The Worker sends the Claude API a system prompt (age rules, mode structure, safety rules) plus the profile and prompt. Claude returns a **structured script**: a list of lines, each with a speaker (narrator or a character) and text.
3. **Review.** The script is saved in D1 with status `draft` and shown to the parent, who can edit lines or regenerate.
4. **Approve.** Approval flips the status to `approved`. **Only approved stories can be sent to text-to-speech** — the gate is enforced on the server, not just in the UI.
5. **Voice.** Each line is sent to the voice provider with that character's voice. The audio clips are stored in R2.
6. **Listen.** The library lists approved stories; the player streams the audio from R2 and caches it on the phone for offline replays.

## Key design decisions

| Decision | Why |
|---|---|
| **Story as a script, not a blob of text** | Lets each character have its own voice, lets parents edit one line, and keeps the voice step simple. |
| **Approval enforced server-side** | The safety promise ("nothing unreviewed is ever voiced") can't depend on a button being hidden. |
| **Voice provider behind one interface** | `speak(text, voice) → audio`. Free TTS today, ElevenLabs tomorrow, by changing one module, not the app. |
| **Secrets stay out of the code** | The Claude API key lives as a Cloudflare secret, never in GitHub. |
| **Minimal child data** | Profile holds first name, age, favorites. Nothing else is collected. |

## Data model (v0.2)

```
stories  (id, title, mode, script_json, status[draft|approved], favorite,
          created_at, approved_at)
```

Decision (23 December 2026): **the server stores no child data.** There is no profile table and no stored prompt. The child's name, age, favorites and people stay in the parent's browser. Stories are saved with the placeholder `{{child}}`, which the browser replaces with the real name when it shows or reads the story. Parents should use roles ("Grandma"), not names, for the people in a story.

Database rules (enforced by the database itself, not just the code): `status` can only be `draft` or `approved`; `mode` can only be `social`, `adventure` or `bedtime`; and a story has an approval time if and only if it is approved.

Audio (v0.3) will add a table linking each story line to a file in R2.

Migrations live in `migrations/`. The first one (`0001_create_stories.sql`) was applied to the live database by hand and recorded in `d1_migrations`, because this project has no deploy-time migration step yet. Later migrations are applied the same way until that exists.

## How the pieces connect for development

- **GitHub** holds the code. Each feature is a branch and a pull request with a plain-English summary.
- **Cloudflare** is connected to the GitHub repo: merging to `main` triggers an automatic build and deploy.
- **Claude Code** does the building: it reads the repo, follows [`CLAUDE.md`](../CLAUDE.md), runs the app locally with Wrangler, and opens pull requests for review.

## Costs (prototype, one family)

| Piece | Cost |
|---|---|
| Cloudflare Workers, D1, R2 | Free tier |
| GitHub | Free |
| Claude API | ~1–2¢ per story (estimate, to be confirmed against real usage in v0.2) |
| Voices | Free TTS to start |

## Deployment (v0.15)

The prototype is a single static page, so it is published as a Cloudflare Worker with static assets and no server code. `wrangler.jsonc` at the repo root tells Cloudflare to serve the `prototype/` folder. The repo is connected in the Cloudflare dashboard (Workers & Pages, Import a repository), so each merge to `main` redeploys automatically. Static file requests are free.

**v0.2, slice A:** the Worker now has a `main` script, `src/index.ts`. It answers `/api/health`, returns a 404 for any other `/api/` path, and hands everything else to the static prototype. `wrangler.jsonc` sends only `/api/*` to the Worker first, so the prototype stays a plain static site. A D1 binding and the story endpoints are added in later slices; the deploy path stays the same.
