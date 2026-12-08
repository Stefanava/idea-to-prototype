# 1. Use Copier for the template

- **Date:** 8 Dec 2026
- **Status:** accepted

## Context

Projects made from the template should pick up later improvements, with control over which files are shared and which belong to the project.

## Decision

Use Copier. `copier update` merges template changes into existing projects, and `_skip_if_exists` marks files the project owns.

Rejected: a plain GitHub template repo (no updates after creation), Cookiecutter with cruft (similar, less built in), a custom Node script (more work for the same result).

## Consequences

Needs Python 3 to create or update projects. The projects themselves can be any language.
