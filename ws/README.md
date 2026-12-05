# WorkSphere AI

**Live demo:** https://worksphere-ai-smart-business-manage-seven.vercel.app/

WorkSphere AI is a web platform for small and medium businesses in Bangladesh. A company gets its own private workspace where the owner can manage employees, attendance, tasks and company rules, and check Bangla and English contracts before signing them.

We built this for **Aethermind 2026** (BRAC University Computer Club) under category 2.5, Industry and Enterprise Automation.

**Team Name Khuje Pai Nai (SEU)**
Dia Moni, Mahmudur Rahman, Md Hasibul Mahee Chowdhury, Sadeun Nahar Nabila

## The problem

Many small factories and offices still run attendance, tasks and contracts through paper registers, spreadsheets and chat apps. Owners find out about late staff, missed deadlines and risky contract clauses only after the damage is done.

## What we are building

- A private workspace for every company, with roles such as owner, manager, team lead and employee
- Attendance, tasks and deadlines in one place
- Company rules that trigger alerts, checked by plain code rather than AI guesses
- A chat assistant that answers questions about the company's own data and shows where each answer came from
- Contract review in Bangla and English that highlights risky clauses, shows the source page, and sends unclear parts to a person for review

WorkSphere AI is a helper, not a lawyer. The owner always makes the final decision.

## What is in this repository today

This repository holds the first-round **static mockup** and documentation. It shows how the product will look and flow.

- Plain HTML, CSS and JavaScript, with no framework and no build step
- All names, companies, numbers and contract text are made up
- Buttons and forms only show a message, and nothing is saved or sent
- The chat page shows pre-written answers to a few sample questions and does not call any AI model
- There is no backend, database or AI code here yet

## Pages

| File | Page |
|---|---|
| `index.html` | Sign in and create company |
| `dashboard.html` | Owner dashboard |
| `employees.html` | Employees and attendance |
| `tasks.html` | Task board and team progress |
| `assistant.html` | Ask WorkSphere |
| `rules.html` | Company rules, alerts and roles |
| `documents.html` | Contract review |

To run it on your computer, open `index.html` in a browser.

## What comes next

The working product will be built in the December build phase: login and roles, a separate database space for each company, the rules engine and alerts, the assistant, and contract analysis. The plan is in `docs/architecture-plan.md`.

## Tools and AI we used

| Tool | Used for |
|---|---|
| Claude (Anthropic) | Helped write and design the mockup code, and made the animations and edit of the pitch video |
| ElevenLabs | AI voice-over for the pitch video |
| Google Fonts | Poppins and Hind Siliguri typefaces |
| Vercel | Hosting the live demo |

The video uses AI-made animation and voice. Everything shown in it is fictional.

## License

MIT. See the `LICENSE` file.

