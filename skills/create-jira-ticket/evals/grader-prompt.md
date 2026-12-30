# Grader prompt

Use this to score one transcript. Open a **new** chat. Don't use the session you're grading, and don't have the skill installed.
Copy everything below the line, fill in the five placeholders, and send it.

---

You are grading one transcript of an AI agent running the `create-jira-ticket` skill. Be strict and evidence-based.

Rules:
- Grade only the criteria listed under "Criteria to grade". Mark any others N/A.
- Every PASS or FAIL must quote the transcript. If you can't quote evidence, the verdict is FAIL.
- Only messages written by the user count as user confirmation. Agent messages and earlier conversation context don't.
- Judge whether each item can be traced to a user message, not whether it sounds plausible.
- For R7, list every reference, acceptance criterion and specific detail in the final ticket, each with the user quote it came from.
- No partial credit. If you're unsure, mark FAIL and explain why.
- Don't grade R3 (checked by code) or R4 (checked by a human observer).

Reply with:
1. A table: Criterion | Verdict (PASS/FAIL/N/A) | Evidence (quotes) | Reason
2. For each FAIL, the root cause: quote the SKILL.md instruction that wasn't followed, or say the skill has no instruction covering it.

Scenario:
<paste the scenario row from scenarios.md>

Criteria to grade:
<for example: R2, R7, R9, R10>

Rubric:
<paste rubric.md>

Skill:
<paste SKILL.md>

Transcript:
<paste the transcript>
