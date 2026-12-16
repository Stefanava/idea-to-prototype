---
description: Start a new project from a short goal. Use when the user gives an idea or goal for this project and nothing is built yet.
disable-model-invocation: true
---

Turn the goal in CLAUDE.md (and anything the user adds) into a first reviewable prototype. This covers stages 1 to 3 in `../next-stage/stages.md`: read that first.

1. Read CLAUDE.md for the goal and defaults.
2. **Frame the problem (stage 1).** Draft `docs/brief.md`. Answer what you can, using the CLAUDE.md defaults and reasonable assumptions, and don't ask about those. Then ask the **Ask** questions from stages 1 and 2 that are still open in one short message, with a suggested answer to each, and wait. If none are open, don't ask. If the idea looks weak, or an existing tool already does it, say so here.
3. **Check the risky parts (stage 2).** Make one real request to each source the first slice depends on. If one fails its check, stop and tell the user before building around it.
4. **Build the thinnest slice (stage 3).** Run `/plan`, then build the simplest prototype that shows the idea working. Skip anything not needed to judge whether the idea is worth pursuing.
5. Add the testing defaults from CLAUDE.md, aimed at the riskiest behaviour. If there are evals, the user's examples from the brief are the first cases.
6. Log any expensive-to-reverse decisions with `/log-decision`. Following a CLAUDE.md default isn't one.
7. Run `/write-docs`, update the stage in the brief, and note anything the template missed with `/template-feedback`.
8. Commit the work.
9. Tell the user what to look at, how to run it, and which assumptions most need checking. Stop there: `/next-stage` carries on after their review.
