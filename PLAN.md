# idea-to-prototype: plan

## Summary

- A personal project template for building with AI. It takes a short goal and gets to a prototype you can look at quickly, with decisions logged and a cheap way to deploy.
- It's a personal style guide and spin-up kit. The projects built from it are where it proves itself.
- Improvements to the template can be pulled into projects already made from it, and each file is marked as shared or project-only.
- First real use is the music migration tool.

## How a new project starts

_Extended on 16 Dec 2026 with stages and gates: see [docs/framework.md](docs/framework.md)._

1. You give a short goal.
2. The AI fills in defaults from the template and asks only what it can't reasonably assume.
3. It writes a short plan, with an assumptions section for the small calls it made.
4. It carries on and builds a simple prototype, not the full thing. It stops for your approval only on risky or costly steps (paid services, deploying, deleting data).
5. You review the prototype, the plan and the decision log together.

## Defaults every project gets

- **Hosting.** Fly, free tier only. Supabase for data where needed. Up to about £5 a month only on projects you choose.
- **Testing.** A few unit tests on the riskiest behaviour, one end-to-end check that the prototype works, and a small eval set for anything that calls a model. Evals run when prompts or model settings change, not on every deploy.
- **Docs.** README summarising everything in about a page, plus an architecture page with one diagram (Mermaid), the decision log, a deploy and cost note, and what's next or known limitations. Each opens with a short summary, with detail below.
- **Decision log.** Only choices that are expensive to reverse (stack, hosting, data model, which model to call). The AI writes each entry and you review them.

## What's in the template

- `CLAUDE.md`: only what Claude can't learn from the repo (your working style, the stop-before-cost rule, the docs and testing defaults).
- Commands or skills for the steps above (start project, write plan, log decision, write docs).
- A hook that enforces the stop-before-cost rule, since a line in CLAUDE.md can be ignored.
- Doc templates and an empty decision log.
- Test and eval scaffolding, and a GitHub Actions workflow.
- Fly config with scale-to-zero and a note on setting a spending alert.

## Borrowed from elsewhere

- [GitHub Spec Kit](https://github.com/github/spec-kit): plan before building.
- [Claude Code best practices](https://code.claude.com/docs/en/best-practices): rules that must always hold go in hooks and CI, not prompts.
- [Architecture Decision Records](https://adr.github.io/): format for the decision log.
- [Copier](https://copier.readthedocs.io/en/stable/configuring/): template updates, with per-file shared or project-only settings.
- [Mermaid](https://mermaid.js.org/) and the [C4 model](https://c4model.com/): short diagrams kept as text.

## Decided (8 Dec 2026)

- **Copier for template updates.** It needs Python, which is already on the Mac. Other languages are fine where they fit.
- **Default stack.** Node.js, with React or plain HTML for front ends where needed.

## Not in the first version

- A separate project summary add-on (dropped, the README does that job).
- Usage or token warnings (dropped).
