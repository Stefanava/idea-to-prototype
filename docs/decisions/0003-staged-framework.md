# 3. Run projects in stages, with the questions in one shared file

- **Date:** 16 Dec 2026
- **Status:** proposed (Stefan to review)

## Context

The template covered starting a project, but not what comes after the first prototype. Lessons from a project only reached the template if someone remembered them.

## Decision

Seven stages, each with question prompts and a gate. They live in `stages.md` beside the `/next-stage` skill, which is shared, so `copier update` improves existing projects. A project's answers live in `docs/brief.md`, which it owns. Claude answers what it can and asks only the questions marked **Ask**. The user can skip a gate, with the reason noted.

Rejected: a skill per stage (seven files to keep consistent), questions inside the brief (project-owned, so they'd never update), and a fixed questionnaire (slow, and most answers can be assumed).

## Consequences

Starting a project takes a little longer, in return for finding weak ideas and blocked data sources before building. The stages come from one project, so expect to change them after the second.
