# Stages

How a project goes from a goal to something public. This file is shared: improvements made in idea-to-prototype arrive with `copier update`. The project's own answers live in `docs/brief.md`.

## How to use the questions

- Answer each question yourself first, from the goal, the repo, the defaults in CLAUDE.md or research. Write the answer down, marked as an assumption if it is one.
- **Ask** marks the questions only the user can answer. Ask those that are still open, in one short message, with your suggested answer to each. Skip any the user has already answered.
- A stage ends when its gate is met. If a gate can't be met, say so and recommend changing the idea, going back a stage or stopping. Stopping early is a good result.
- Two things run through every stage: log expensive-to-reverse decisions (`/log-decision`), and note anything the template should have asked or done (`/template-feedback`).

## 1. Frame the problem

Output: `docs/brief.md`.

- **Ask:** Who has this problem, and when did you last see it happen?
- **Ask:** What decision or task should be easier afterwards?
- **Ask:** Can you give 3 real examples, each with the answer you'd expect? (They become the first eval cases.)
- What do people use today, and what does it leave them to do by hand? Look for existing tools before answering.
- What would make this not worth building?
- What will it deliberately not do?

Gate: the problem fits in two sentences, with no mention of the solution, and the brief says what existing tools leave undone.

## 2. Check the risky parts

Output: the "Risks checked" table in `docs/brief.md`.

- What has to be true for this to work at all? List the top 3, riskiest first.
- For each outside source or API: is access free, allowed by its terms, and does one real request return the fields needed? Make the request, don't rely on the documentation.
- What can't be reached, and does the idea survive without it?
- **Ask:** Which accounts, keys or data would you need to provide, and are you happy to?

Gate: one real response saved from each source the first slice depends on.

## 3. Build the thinnest slice

Output: `docs/plan.md` and a working prototype.

- What is the one path, from real input to useful output, that shows whether the idea works?
- Can it be read-only? Leave anything that writes, sends or deletes for stage 5.
- What can be one of something (one source, one user type, one format) for now?
- Does it need a model? Try rules first where they could do the job, and use a model only for what they leave over.
- For every planned feature: which line of the brief does it serve? Leave it out if there isn't one.

Gate: the user has run it, or seen it run, on real input. Stop here for their review.

## 4. Measure before adding features

Output: `evals/cases.json` and a baseline in the README, as counts and percentages. Without fuzzy logic or a model, use unit tests on real examples instead.

- **Ask:** Who can say what the right answer is, and will they label some cases?
- **Ask:** Which mistake is worse, a miss or a false alarm? What result is good enough to carry on?
- What did the first real run get wrong? Add each mistake as a case before fixing it.
- How many cases came from real data, and how many were made up? Report them separately.
- Are there cases where the right answer is "I don't know"?
- What does one run cost? Ask before any run that calls a paid model.

Gate: a baseline on real cases, compared with the bar the user set.

## 5. Add features one at a time

Output: a short plan per feature (`/plan`), and the evals re-run after each change to the logic they score.

- **Ask:** After using it, what got in your way or went unused?
- Which one feature helps the decision in the brief most?
- If it writes, sends or deletes: is there a preview, a small trial, a record of what changed and an undo?
- What happens on a second run, or if a run stops half way?
- What can be removed? Check this after every 3 or so features.

Gate: the brief still describes what was built, and the evals are no worse than the baseline.

## 6. Go public

Output: a README someone else can follow, and the user's explicit yes.

- **Ask:** Are you happy for this to be public, including the name and the full git history?
- Is there anything private or secret in the files, the screenshots or any past commit?
- Do the screenshots use sample data, and is anything mocked up labelled as an illustration?
- Does a fresh clone run by following the README alone?
- Do the README, next steps and decision statuses match what exists now? Look for decisions still "proposed" and limitations since fixed.
- Does each claim say what it was tested on?

Gate: the user has seen the list of what goes out and said yes.

## 7. Feed back into the template

Output: `docs/template-feedback.md`, reviewed with the user.

- What did we learn late that a question could have surfaced early? At which stage?
- What was built and then removed, and what would have stopped it being built?
- Which questions were never useful? Suggest removing them.
- What was done by hand that the template could do?

Gate: each suggestion is accepted, rejected or left open by the user.

## Extra questions for high-stakes subjects

Use these as well when people could act on a wrong answer about law, regulation, money, health or safety.

- **Ask (stage 1):** Who is accountable for acting on the output, and what do they check before they do?
- Stage 2: What is the authoritative source? How is it versioned, and how would we know it changed?
- Stage 2: Do the source's terms allow storing and quoting it?
- Stage 3: Does every claim link to the exact passage and date it came from?
- Stage 4: Are there cases for superseded text, text that doesn't apply, and questions the source doesn't answer?
- Stage 6: Does the output say it's a demonstration and not advice, next to the output as well as in the README?
