# Build log

A short, honest diary of how Little Ears is being built: what was decided, what went wrong, what I learned. Newest first.

## 21 December 2026: planning v0.2
Wrote the v0.2 plan. Key decision: build the approval gate *before* the story generator, so the safety rule exists before the thing it protects. Also noticed that a public site with a paid API behind it needs a login in front, which I had not thought about until the plan forced the question. Considered a pivot to school professionals; recorded it as an untested hypothesis rather than rebuilding.

## 17–19 December 2026: first real use of the review team
Ran the safety reviewer and the portfolio coach over the whole repo before going public. They found no secrets, but the portfolio coach caught that my README overstated the approval gate (it is only simulated in the browser today). Fixed the wording. Lesson: describe what exists, not what is planned. A Cloudflare preview-build check failed on that pull request; the production deploy worked, and I still have not seen the cause.

## 15 December 2026: a review team and a live site
Added six specialist AI reviewers (safety, child development, story editing, design, portfolio, plus a lead). Tested three on a deliberately bad story with ten planted flaws; all three found all ten, but the flaws were obvious, so it proves little. Connected the repo to Cloudflare so every merge to `main` redeploys.

## 11 December 2026: first prototype
Built the clickable v0.1 prototype and added a cast picker and paste-your-own-story. Only the front end exists: sample stories and the phone's built-in voices, which sound robotic. Parent approval is a hard rule in the docs but only simulated in the UI.

## Early December 2026: the idea
Personalized audio stories for my toddler, made with a parent and approved by a parent. Chose a free-first stack (Cloudflare, GitHub) and wrote the working agreement in `CLAUDE.md`: one feature per pull request, I merge, no secrets in the repo, minimal child data.
