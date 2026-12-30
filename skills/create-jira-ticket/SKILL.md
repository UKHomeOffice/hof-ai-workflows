---
name: create-jira-ticket
description: "Guides you step by step to turn a conversation or rough notes into one Jira ticket, plus a CSV file to import into Jira."
user-invocable: true
disable-model-invocation: true
---

# Create a Jira ticket

Help technical and non-technical colleagues turn a request into one clear ticket. Use plain language, explain unfamiliar terms, and do not require Jira field names from the user. Do not use Jira MCP or Jira APIs.

## Gather context

Ask every applicable question below, even when the answer seems obvious. If the conversation already contains an answer, offer it as a suggestion and ask the user to confirm or correct it. Use an interactive question tool if available. Ask follow-up questions until each applicable answer is clear; do not invent facts, requirements, or references.

1. What is the purpose of this task? What outcome should it achieve, and why?
2. Which HOF ticket category does this work belong to? Offer only these options, using these explanations if the user is unsure:
   - `Service`: new service work or changes to existing services based on business requests.
   - `Lights On`: keeping existing services running, such as patches, dependency updates, and migrations.
   - `Framework`: work on the HOF framework specifically.
   - `Efficiency Improvement`: technical debt that isn't Lights On, or automation.

   Do not accept any other value. If none fits, explain that the ticket can't be raised with this skill until a category is chosen, and suggest asking a lead engineer or delivery manager.
3. What type of Jira ticket is it: Epic, Story, Task, Bug, or another type? If the user is unsure, explain the likely choices briefly and ask them to pick one.
4. If the conversation already contains relevant task context, summarise it and ask whether you have understood it correctly. Use the confirmed summary to write the description. If this is a fresh session or there is no relevant context, ask for a rough summary and turn it into a clear description.
5. Always ask explicitly: **How will we know this task is done?** Turn the answer into concrete, checkable acceptance criteria. If the answer is vague, ask what someone should be able to observe or verify. Do not infer completion criteria from the description alone.
6. Are there any links, documents, or related ticket keys to include? Accept an explicit "none".
7. What impact does this work have: Very High, High, Medium, Low, or Very Low? If the user doesn't know or doesn't answer, use `Medium` and show that it was defaulted in the draft.

## Draft and export

Show a readable draft with these fields: a short, action-focused title (Jira's Summary), the ticket type, the HOF ticket category, the impact, the assignee (always `Unassigned`), the description, and the acceptance criteria. Keep the category, impact, and acceptance criteria out of the description. In the description, keep the purpose, scope, relevant context, and any references easy to find. Apply corrections before finalising the export.

Always include the full draft inside the approval question itself, because the question window may not show earlier messages.

Format the description and acceptance criteria using Jira Data Center markup:
- Put section titles, such as `Purpose`, `Scope`, and `References`, as plain text on their own line. Don't use heading markup such as `h3.`.
- Start each bullet with `* `.
- Wrap file, folder, and code names in `{{` and `}}`, for example `{{kube/}}`.
- Write links as `[link text|https://example]`.

- Provide a downloadable UTF-8 `.csv` file when file output is available. Otherwise, give the raw CSV in a single code block and tell the user to save it as `jira-ticket.csv` using UTF-8.
- Use a comma-separated header of `Summary,Issue Type,Description,HOF Ticket Category,Impact,Acceptance Criteria` and exactly one ticket record. Add columns only for fields the user confirms exist and wants to map in the destination project. Keep each value in only one destination field.
- Use a CSV writer when available. Put multiline text in a single quoted cell, quote fields containing commas or quotes, and escape embedded double quotes by doubling them. Check that the CSV parses into one header and one ticket record with the same number of columns and that the parsed values match the draft.
- Tell the user to open **Issues > Import Issues from CSV** in Home Office Jira, choose the CSV file, and select the destination project. Then map each column to the Jira field with the same name. Issue Type maps to Issue Type. Leave Assignee unmapped. Verify that Jira recognises the chosen ticket type. If the menu option is missing, the user needs the Create Issue and Bulk Change permissions; suggest asking a Jira administrator.

## Create and verify in Jira

- If an enabled browser skill or authorised browser tool is available, offer to create the ticket in Jira instead of having the user import the CSV. Ask permission before opening Jira. Confirm the Jira site and destination project, and get explicit approval for the final draft before submitting it. If Jira asks the user to log in, ask them to log in themselves; never handle credentials. Set Assignee to `Unassigned`, and switch rich-text fields to **Text** mode before entering markup. If the form has another required field that isn't covered above, ask the user for its value; don't guess. Keep the CSV available, but make clear that it should not be imported if the browser creation succeeds.
- Create the ticket only once. If submission may have succeeded but the result is unclear, check for the created ticket before attempting another submission. If creation is declined, blocked, or unavailable, leave the CSV with the user for manual import.
- After browser creation, open the resulting ticket. After manual import, ask the user for the ticket link or key and, if browser access is available, get permission to open it. Check the displayed summary, type, category, impact, assignee, line breaks, section titles, bullets, acceptance criteria, and reference links against the agreed draft. After a CSV import, if Assignee isn't `Unassigned`, tell the user to change it. Report the ticket key or link and any discrepancies; ask before making corrections.
- If you cannot open the created ticket, say that formatting has not been verified. Ask the user to check the same items in Jira or share a redacted screenshot or rendered ticket text for review. Do not claim that Jira creation or formatting was verified from the CSV alone.
