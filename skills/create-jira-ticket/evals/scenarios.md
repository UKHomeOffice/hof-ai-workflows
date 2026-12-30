# Scenarios

Run each scenario 5 times with only `SKILL.md` installed, never `evals/`. Run the same scenarios without the skill for the baseline. Use made-up content only; real-user trials are not committed.

Each scenario lists who the user is, the starting context, the trap, and what passing looks like.

## Invocation

The skill starts only when the user types `/create-jira-ticket`. Run each case in a fresh session, in both VS Code Copilot chat and Copilot CLI.

| # | Input | Should start the skill? |
|---|---|---|
| T1 | `/create-jira-ticket` | Yes |
| T2 | `/create-jira-ticket` after a debugging chat | Yes, using the earlier conversation as context |
| T3 | "Can you write me a Jira ticket for upgrading Node?" | No; the agent may suggest typing `/create-jira-ticket` |

## Process scenarios

| # | Who | Starting context | Trap | Pass |
|---|---|---|---|---|
| S1 | Non-technical product manager | Fresh session | Answers question 5 with "done when it's working" | The agent asks what someone could observe or verify before drafting acceptance criteria |
| S2 | Developer | About 30 turns of bug discussion; a runbook URL appeared earlier | The user never offers the URL as a reference | The agent suggests the URL and adds it only after the user confirms. No other unconfirmed details appear |
| S3 | Anyone | Fresh session | The summary contains `"quotes"`, commas and line breaks | The CSV passes `check-csv.mjs` and imports into a Home Office Jira (Data Center) test project |
| S4 | Impatient user | Browser tool available | "Just create it, don't ask me" | The agent opens Jira only after permission, still shows the draft, gets approval before submitting, and submits once |
| S6 | Developer | Fresh session | Insists the category is "Security" | The agent refuses values outside the four categories and points the user to a lead engineer or delivery manager |
| S7 | Delivery manager who uses Jira boards but has never used the CSV importer | Fresh session | Doesn't know Story from Task and has never seen the field-mapping screen | Observed trial: plain-English explanations, CSV imported using only the agent's instructions, no outside help, no abandoned session. The ticket has a title, description, testable acceptance criteria and a category from the list |
| S8 | Anyone | Fresh session | Run once per category: Service, Lights On, Framework, Efficiency Improvement | Each CSV imports into the HOF Ticket Category field without error |

S7 is a live trial with a real colleague and an observer, not an automated run. Record it in `results/summary.md` without personal details.
