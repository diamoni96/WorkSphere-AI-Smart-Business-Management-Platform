# WorkSphere AI

**Live demo (static prototype):** https://worksphere-ai-smart-business-manage-seven.vercel.app/

AI operations and compliance platform for small and medium businesses in Bangladesh.
Round 1 submission for **Aethermind 2026** (BRAC University Computer Club), category 2.5 Industry and Enterprise Automation.

**Team: Name Khuje Pai Nai** (SEU): Dia Moni, Mahmudur Rahman, Md Hasibul Mahee Chowdhury, Sadeun Nahar Nabila

## What this repository contains right now

This is the **Round 1 static frontend mockup and documentation only**, as the rulebook allows before 11 December 2026, 12:00 PM.

- Plain HTML, CSS and JavaScript. No framework, no build step.
- All people, companies, numbers and contract text are **made up**.
- Buttons and forms only show a message. Nothing is saved or sent.
- The chat page shows **pre-written answers** for a few sample questions. It does not call any AI model or any API.
- There is **no backend, no database, no API integration and no AI code** in this repository.

## Screens

| File | Screen |
|---|---|
| `index.html` | Sign in and create company |
| `dashboard.html` | Owner dashboard |
| `employees.html` | Employees and attendance |
| `tasks.html` | Task board and team progress |
| `assistant.html` | Ask WorkSphere (sample questions) |
| `rules.html` | Company rules, alerts and roles |
| `documents.html` | Contract review with highlighted clause |

## Run it locally

Open `index.html` in a browser. No install is needed.

## What we plan to build (10-day phase, 11 to 20 December 2026)

Private workspace per company with roles, attendance and tasks, rule-based alerts, an assistant that answers from company data, and Bangla/English contract analysis with source citations. See `docs/architecture-plan.md`. This is a plan only and is not implemented yet.

## AI and outside tools used (Aethermind rule 7.2)

| Tool | Used for |
|---|---|
| **Claude (Anthropic)** | Helped write and design the mockup code, and created the animations and edit of the pitch video |
| **ElevenLabs** | AI-generated voice-over for the pitch video |
| **Google Fonts** (Poppins, Hind Siliguri) | Typography, loaded from fonts.googleapis.com |
| **Vercel** | Hosting the live demo |

The pitch video uses AI-generated animation and AI-generated voice. This is labelled in the video description. All characters, companies and data shown are fictional.

## License

MIT. See `LICENSE`.
