# The project framework

## Summary

Seven stages take a project from a goal to something public. The questions and gates live in one shared file, [stages.md](../template/.claude/skills/next-stage/stages.md), so every project picks up improvements. This page explains why each stage is there, based on the first project built with the template, [streaming-switch](https://github.com/Stefanava/streaming-switch).

```mermaid
flowchart LR
  A[1 Frame] --> B[2 Check risks] --> C[3 Thinnest slice] --> D[4 Measure] --> E[5 Add features] --> F[6 Go public] --> G[7 Feed back]
  E --> D
  G -.-> T[(Template)]
  T -.-> A
```

`/new-project` runs stages 1 to 3 and stops for review. `/next-stage` checks a gate and moves on. Logging decisions and suggesting template changes happen throughout.

## What streaming-switch taught us

| Stage | What happened | What the framework does about it |
| --- | --- | --- |
| 1. Frame | A ranking with weights, and a "friends on it" factor, were built and then removed within two days. The page now shows the facts and leaves the weighing to the reader. | The brief names the decision the project helps with, and each feature has to serve it |
| 2. Check risks | API access decided which two platforms came first. Tidal's search had changed, so matching didn't work until the request was rewritten | One real request to each source before building on it |
| 3. Thinnest slice | The first prototype was read-only, with one source and one target. Copying music came the next day | Read-only first, and one of everything |
| 4. Measure | 15 of the 21 matcher cases (71%) were written alongside the matcher. The other 6 (29%) came from the first real run, which caught two mistakes the made-up cases had missed | Real examples asked for in stage 1, real mistakes added as cases before fixing them, and the two kinds reported separately |
| 5. Add features | Copying had a dry run and a one-playlist trial from the start. Undo came later, and switching again after an undo took several fixes | Preview, trial, record and undo considered together, along with second and interrupted runs |
| 6. Go public | Screenshots were added six days after publishing, and one needed a label saying it was an illustration. A week after publishing, one decision was still marked proposed though it had been built and used, and one limitation listed had been fixed | Screenshots, labels and stale docs checked before publishing |
| 7. Feed back | Lessons about outside APIs were added to the template by hand, with no step to prompt it | Suggestions are written down as they come up |

Stage 4 is a change, not a description: streaming-switch didn't have evals before its features. The extra questions for high-stakes subjects build on its rule of sourced facts only, but are otherwise untested.

## Improving it

1. While working on a project, Claude adds suggestions to that project's `docs/template-feedback.md`.
2. Stefan accepts or rejects them, at the latest in stage 7.
3. Accepted ones are made here, in `stages.md`, the skills or the defaults, with a line in the table below. Tag a new version, then run `copier update --trust` in each project.

A question earns its place by changing what gets built. Drop any that two projects in a row didn't need.

| Date | Change | Came from |
| --- | --- | --- |
| 16 Dec 2026 | First version of the stages | streaming-switch |
