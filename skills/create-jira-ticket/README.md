# Create Jira ticket

[`SKILL.md`](./SKILL.md) turns a conversation or rough notes into one Jira ticket and a CSV file you can import into Home Office Jira (Data Center). The skill asks you questions one at a time, so you don't need to know anything about Jira fields or AI agents.

## Install (one time)

1. Open the **Terminal** app on your Mac.
2. Copy and paste this command, then press Enter:

   ```bash
   mkdir -p ~/.copilot/skills/create-jira-ticket && curl -fsSL https://raw.githubusercontent.com/UKHomeOffice/hof-ai-workflows/main/skills/create-jira-ticket/SKILL.md -o ~/.copilot/skills/create-jira-ticket/SKILL.md && echo "Installed"
   ```

3. When you see `Installed`, restart VS Code. If you use Copilot CLI, start a new session.

This works in both VS Code Copilot chat and Copilot CLI. To get the latest version, run the same command again.

## Use

In Copilot chat or Copilot CLI, type `/create-jira-ticket` and press Enter. The skill doesn't start on its own, even if you mention Jira.

You can type it in a new chat and describe the task when asked. Or type it after you've already discussed the task, and the skill will suggest a description from that conversation for you to check.

Only install `SKILL.md`; don't copy `evals/`. An agent that can read the rubric may learn to pass the tests instead of following the skill.

## Evaluating the skill

- [`evals/scenarios.md`](./evals/scenarios.md): the test scenarios.
- [`evals/rubric.md`](./evals/rubric.md): pass/fail criteria and thresholds.
- [`evals/grader-prompt.md`](./evals/grader-prompt.md): a ready-to-paste prompt for having an AI score a transcript against the rubric.
- [`evals/check-csv.mjs`](./evals/check-csv.mjs): checks a generated CSV. Run `node evals/check-csv.mjs ticket.csv [expected.json]`, where `expected.json` maps column names to the agreed draft values.
- [`evals/results/summary.md`](./evals/results/summary.md): committed results. Raw transcripts go in `evals/results/transcripts/`, which is gitignored.
