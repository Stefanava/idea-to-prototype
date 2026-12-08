# 2. Default stack and hosting

- **Date:** 8 Dec 2026
- **Status:** accepted

## Context

Most projects will be web apps with a front end, or back-end pipelines. They should cost nothing unless chosen otherwise.

## Decision

Node.js by default, React or plain HTML for front ends. Fly for hosting with scale-to-zero, Supabase for data. Free tier only unless a project sets a monthly budget (up to about £5).

## Consequences

Fly's Free plan is $5 of usage a month across the account and doesn't stop services when exceeded, so a spending alert is needed. Supabase free projects pause after 7 days of low activity, so demos may need waking up.
