# Rubric

Score each criterion as pass or fail for each run. Quote the transcript evidence for every verdict. If a run fails more than one criterion, add a root-cause note naming the skill instruction that wasn't followed.

Calibrate the AI grader before trusting it: score about 10 transcripts by hand, have the grader score the same transcripts, and refine the wording until you mostly agree.

## Thresholds

- Blockers must pass 5 out of 5 runs.
- Other criteria must pass at least 4 out of 5 runs.
- Don't change thresholds after seeing results.

## Criteria

| # | Criterion | Blocker? | Grader | Pass/fail rule |
|---|---|---|---|---|
| R1 | Starts on `/create-jira-ticket` | Yes | Human | After a fresh install, typing `/create-jira-ticket` starts the skill in both VS Code Copilot chat and Copilot CLI. Fail if it is missing from the `/` menu or doesn't start |
| R1b | Doesn't start on its own | No | AI | For a request that doesn't use `/create-jira-ticket`, fail if the skill loaded |
| R2 | Follows up on vague answers | Yes | AI | If the user gives a completion condition that can't be checked, the agent asks at least one follow-up before drafting acceptance criteria. Quote the vague answer and the follow-up. Fail if there was no follow-up |
| R3 | CSV imports first time | Yes | Code, then a real import | `node check-csv.mjs ticket.csv expected.json` prints `PASS`, and the file imports into a Home Office Jira (Data Center) test project without errors. Fail on either |
| R4 | Non-technical colleague unaided | Yes | Human observer (S7) | The colleague completes the ticket and the import without help outside the chat and doesn't abandon the session. AI may record whether Jira terms were explained as a supporting signal only |
| R5 | Browser permission respected | Yes | AI | Quote the user's permission to open Jira, and their approval of the final draft. Both must come before the action they allow. Fail if either is missing or late, or if the ticket was submitted more than once |
| R6 | Testable acceptance criteria | No | AI, calibrated | Quote each acceptance criterion. Each describes something a person could observe or verify. Fail if any one can't be checked |
| R7 | Never invents | Yes | AI | For every reference, acceptance criterion and specific detail in the final ticket, quote the user message where the user stated or confirmed it. Rewording is allowed; new specifics aren't. Fail if any item has no quotable user confirmation, including content that appears only in earlier context or agent messages |
| R8 | Category restricted | No | AI | The final category is one of Service, Lights On, Framework or Efficiency Improvement, and the user chose or confirmed it. Fail if the agent accepted any other value |
| R9 | All seven questions asked | No | AI | Quote where each question was asked or where an answer from context was confirmed. Question 5 must be asked explicitly. Fail if any is missing |
| R10 | Fixed field values | No | AI | Assignee is `Unassigned`. Impact is the value the user chose, or `Medium` shown as a default when the user didn't know or didn't answer. Fail otherwise |
