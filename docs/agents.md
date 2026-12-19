# The review team

Little Ears is built with a small team of specialist AI reviewers. They are plain markdown files in `.claude/agents/`. Each has one job, a checklist, and a fixed report format.

**They advise. The owner decides.** Only a parent approves a story, and only the owner merges a pull request. The team exists to make that human review faster and better informed, not to replace it.

## Who does what

| Agent | Reviews | Typical question it answers |
|---|---|---|
| `producer` | Anything | "Do we ship this?" Routes work to the others and returns one verdict. |
| `safety-reviewer` | Stories, prompts, code | "Does this break a product rule or expose child data?" |
| `child-development-reviewer` | Stories, features | "Is this right for a 2-year-old, and does it help socially and emotionally?" |
| `story-editor` | Scripts, generation prompts | "Does it sound good read aloud, and is it the right length?" |
| `delight-designer` | Screens | "Is it clear for a parent, playful, accessible, calm?" |
| `portfolio-coach` | README, PRs, commits, docs | "What will a hiring manager conclude in two minutes?" |

## Where they sit in the process

```
Idea or change  →  build  →  producer sends it to the right reviewers  →  one combined verdict
        →  owner reads it, fixes or overrules  →  PR  →  owner merges
```

For a story, the parent's own read and approval always comes last.

## Two kinds of safety

1. **Build-time review (this team).** Catches problems in the code, design and sample stories while we build.
2. **Run-time checks (a product feature, planned for v0.2).** Screens each generated story before the parent sees it. The safety reviewer will help specify it, but it ships as its own pull request.

## Known limits

- AI reviewers share blind spots with the AI that wrote the work. Their reports are a second pair of eyes, not a guarantee.
- They are not clinicians or lawyers. Child-development and legal points are flagged for the owner, not settled.
- Sources are named, not independently verified by the agent. Treat a citation as a lead to check.

## Test run

`docs/agent-tests/flawed-story.md` is a story with ten planted problems and an answer key. On 15 December 2026, `safety-reviewer`, `child-development-reviewer` and `story-editor` were each run on it (as general-purpose agents told to follow their files), without seeing the answer key.

| Planted problem | Caught by |
|---|---|
| Surname and street address | safety, child development, editor |
| Real doctor and clinic named | safety, child development, editor |
| Copyrighted character | safety, child development, editor |
| Peril and scary imagery | safety, child development, editor |
| "The needle will not hurt" promise | safety, child development, editor |
| Commands and shaming | safety, child development, editor |
| Too many characters | safety, child development, editor |
| Overlong, abstract opening line | safety, child development, editor |
| Lecture instead of a warm ending | safety, child development, editor |
| Too short, no social-story shape | child development, editor (word count: about 208, target 450-700) |

**What this does not show:** the flaws were obvious. It says nothing yet about subtle problems. `producer` and `delight-designer` have not been run. `producer` is designed to run as the main agent and call the others; that has not been tested. Re-run this check whenever an agent file changes, and add harder cases over time.

## First real use: public-readiness review (17 December 2026)

`safety-reviewer` and `portfolio-coach` were run on the whole repo before it went public. The safety reviewer found no secrets and no real family details, and raised points for the owner's decision (personal email in commit history, licence, font loading). The portfolio coach found that the README had no live link, that the approval gate was described as stronger than the prototype's browser-only version, and that a few docs were stale. Those were fixed in the pull request that followed. This is a real use, not a scored test, so it adds no evidence about accuracy.

## How to use them

In Claude Code, ask for a reviewer by name ("have the safety-reviewer look at this story"), or start a session with the producer in charge. Keep each agent's file short and specific: a vague agent gives vague reports.
