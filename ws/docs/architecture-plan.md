# Architecture plan (not implemented yet)

This document describes what we plan to build during the 10-day build phase. No part of it exists in this repository yet.

## Planned parts

1. **Web app**: the screens in this mockup, made interactive.
2. **Backend API**: login, roles, business logic and security checks.
3. **PostgreSQL database**: one private space per company, using row-level security, so one company can never read another company's data.
4. **Rules engine**: plain code that checks company rules (late, overdue, expiring documents) and creates alerts. The AI does not decide these.
5. **Document intelligence**: reads Bangla and English contracts, extracts fields with a confidence score, marks risky clauses and shows the source page. Low-confidence fields go to a person for review.
6. **Assistant**: turns a question into a fixed, company-scoped query, then explains the result in plain language with a table and its source.

## Principles

- The company ID comes from the signed-in user, never from the question text.
- Code decides, AI explains.
- Every AI answer shows where it came from.
- AI-assisted review, not legal advice. The owner makes the final decision.
