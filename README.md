# idea-to-prototype

A personal project template for building with AI. Give it a short goal and it gets to a prototype you can review quickly, with decisions logged and cheap deployment by default.

## Summary

- **What it is:** a [Copier](https://copier.readthedocs.io/) template plus Claude Code skills and a hook. No runtime code.
- **The workflow:** seven stages, from framing the problem to going public, each with question prompts and a gate to pass. Claude answers what it can and asks only what it can't assume. `/new-project` runs the first three and stops at a simple prototype for review; `/next-stage` takes it from there. Risky or costly steps always need approval. See [docs/framework.md](docs/framework.md).
- **It improves with use:** each project records what the template should have asked or done, and accepted suggestions come back here.
- **Every project gets:** a problem brief, a decision log, a one-page README, an architecture page with a Mermaid diagram, a deploy and cost note, next steps, unit tests, an end-to-end check, evals where a model is called or fuzzy logic is worth scoring, and CI.
- **Hosting default:** Fly, scaled to zero, free tier unless a budget is set.
- **Updates:** improvements to the template can be pulled into existing projects with `copier update`. Shared files update; project-owned files (README, docs, decisions, tests, `src/`) are never overwritten.
- **Why:** see [PLAN.md](PLAN.md) and [docs/decisions/](docs/decisions/).

## Use it

Needs [uv](https://docs.astral.sh/uv/) (to run Copier 9 or later) and Node.js 22.

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh   # once, then open a new terminal
uv tool install --python 3.12 copier   # Copier 9 needs Python 3.10+
copier copy --trust gh:Stefanava/idea-to-prototype ~/Sites/my-new-project
cd ~/Sites/my-new-project && git init && npm install
claude   # then run /new-project
```

`--trust` is needed because the template sets up a Claude Code hook. Read `template/.claude/` first to see what it runs.

Pull in later template changes:

```bash
copier update --trust
```

## What's in a new project

| Path | Purpose | On `copier update` |
| --- | --- | --- |
| `CLAUDE.md` | Goal, defaults and working style for Claude | Updated |
| `.claude/skills/` | `/new-project`, `/next-stage`, `/plan`, `/log-decision`, `/write-docs`, `/template-feedback` | Updated |
| `.claude/skills/next-stage/stages.md` | The stages, their questions and gates | Updated |
| `.claude/hooks/cost-guard.sh` | Asks before deploys, paid actions and making a repo public | Updated |
| `.github/workflows/ci.yml` | Unit tests on push; evals on push if they call no model, manual if they do | Updated |
| `fly.toml` | Scale-to-zero Fly config | Updated |
| `README.md`, `docs/` | Project docs, including the brief, decision log and template feedback | Never touched |
| `.env.example` | The keys the project needs | Never touched |
| `tests/`, `evals/` | The project's own tests, eval cases and eval runner | Never touched |

## Borrowed from

- [GitHub Spec Kit](https://github.com/github/spec-kit): plan before building.
- [Claude Code best practices](https://code.claude.com/docs/en/best-practices): rules that must always hold go in hooks and CI, not prompts.
- [Architecture Decision Records](https://adr.github.io/): the decision log format.
- [Mermaid](https://mermaid.js.org/) and the [C4 model](https://c4model.com/): short diagrams kept as text.

## Known limitations

- The stages are new. They come from looking back at one project, streaming-switch, and no project has been run through them from the start yet.
- The cost hook only catches commands it knows about: Fly, Supabase, Vercel, Netlify, Terraform, npm publish and deploy scripts, and GitHub repo creation, visibility changes and releases. `npm test` checks it against examples. It doesn't ask before `git push`, since it can't tell a private remote from a public one.
- The end-to-end check is commented out in CI until the project has a server: set `webServer` in `playwright.config.js`, then uncomment the job.
- `copier update` brings back project-owned files a project deleted (such as the example test), and a shared file the project has changed, like `ci.yml`, comes back as a merge conflict to resolve by hand. Both happened on the first update of streaming-switch.
