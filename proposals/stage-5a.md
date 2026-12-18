# Stage 5A — Simpler daily operation

**Draft 2 for Michael’s review · 18 December 2026 · DEV-0004**

**What changed since [Draft 1](https://github.com/mafmmore-web/JARVIS-Development/blob/ab4b1fbd0fee8941d249a996e686ca4f64a4c329/proposals/stage-5a.md)**

Michael chose nine preferences for everyday work. Keep independent, authorized tasks moving when a decision is pending. Notify Michael immediately when a computer becomes unavailable. A clear instruction to stop takes priority over continued work.

**Agreed direction.** [DEV-0002](https://github.com/mafmmore-web/JARVIS-Development/commit/5eb315ba88eac9d3229d1d26961be63306a66661) keeps five roles and makes Main Chat the intended everyday contact from either computer.

**Current position.** Laptop Command retains its existing primary-contact designation. Stage 5 remains paused. This draft changes no assignment, rule, permission or operating record. Its purpose is to settle how ordinary requests should work before anyone implements them.

## Who handles the request

Start with Main whenever it is reachable. If Main can review a shared draft itself, it should do so and give one answer in Main, even when Michael is on the laptop. Involve another role only when its authority, evidence or execution is needed. The conversation that receives the request remains responsible for the final report.

| Role | Proposed everyday responsibility | Limit |
| --- | --- | --- |
| Main Chat | Primary contact, coordination, ownership and reconciliation | An assignment grants no extra permission. |
| Desktop Command | Perform approved desktop work and verify the destination | Confirm the actual execution host before acting. |
| Laptop Command | Perform approved laptop work and serve as travel or fallback contact | An outage transfers no coordination or governance authority. |
| Configuration | Evaluate system changes and make explicitly approved governance and configuration updates | Only this role may write those changes. |
| Status & Reference | Retrieve current facts, source evidence and recovery guidance | A status report cannot authorize execution. |

### Switching computers

- **At the laptop with Main reachable.** Continue the same conversation. Viewing Main on the laptop leaves it hosted on the desktop. Route a laptop-local task to Laptop Command under the applicable permissions. No routine handover is needed.
- **Leaving home.** Recommend a save only if important progress is exposed. If Michael requests one, check the relevant evidence and report uncovered items before departure. Switching devices alone initiates no save or message.
- **Desktop unavailable.** As soon as Laptop Command detects the outage, tell Michael what is affected. Continue safe, independently authorized work without waiting for a reply. Hold anything requiring Main’s allocation, Configuration, desktop access or unavailable evidence. Keep the original owner attached to unfinished actions. Apply the same notification rule if the laptop becomes unavailable.
- **Back at the desktop.** On request, Main compares the latest shared checkpoint with newer authorized laptop evidence. Match action IDs, check destinations for uncertain outcomes and report conflicts before doing more. Where evidence is missing, identify the smallest outstanding check. A return to Main renews no approval.

**Immediate notice**

> The desktop is unreachable. I’ll keep saving the authorized laptop work. The desktop export is still unconfirmed.

**Final report if the gap remains**

> Partially saved. I verified the laptop notes and shared records. The desktop export is still unconfirmed. When Main is available, it should check the destination before anyone repeats the export.

## How everyday requests should work

| Michael says | Proposed response |
| --- | --- |
| “Check the logs.” | Inspect without writing by default. Report a missing receipt immediately. If the result is verified, ask right away whether to add the receipt. Wait for approval before repairing it. |
| “Save our progress.” | Include the current work and directly related decisions that can be verified within existing permissions, even in another chat. Flag missing or inaccessible evidence. |
| “Save everything.” | Account for all relevant roles and sources across the authorized system. Identify gaps and verify coverage. |
| “Back everything up.” | Check existing recovery coverage. Create only needed, authorized copies. |
| “Make sure everything is up to date.” | Compare current evidence. Resolve permitted differences and flag decisions that need authority. |
| “Get everyone on the same page.” | Establish the alignment needed. Distinguish available records, retrieval, delivery, acknowledgement, agreement, application and verified results. |
| “Save and shut it down for now.” | Preserve authorized progress, disclose gaps and pause work even if saving is incomplete. Leave the computer running. |
| “Continue where we left off.” | Recover context, check holds and identify the next permitted step. Keep paused work paused. |
| “Stop.” | Pause all active tasks under the receiving role’s control immediately. If the intended scope is unclear, ask which tasks Michael meant before any further work. |

Select the scope first — current task, related work or whole system. Decide separately whether fresh contact is necessary. Use existing evidence where sufficient. A broad request never grants permission for unrelated actions or individual cross-chat sends.

## When to ask, notify or pause

**Missing receipts.** If three of four results are verified, list the three separately in one immediate repair popup. Flag the fourth for investigation and exclude it from the proposed repairs. Add only the approved receipts. Never repeat an operation just because its receipt is missing.

**Related permissions.** When permitted, use one popup with separate choices. For example, Main might ask for three decisions during a system-wide save.

1. May Main message Laptop Command to confirm the latest laptop changes?
2. May Main message Configuration to request the backup?
3. May Configuration create one private copy of the specified workbook in the named recovery folder?

Show the actual workbook and destination before asking. A yes to a message does not authorize execution. Respect each answer, any dependencies, the sending chat’s rules and required platform prompts.

**New scope.** If a new file falls outside an approved backup, continue the approved backup unchanged when safe. Flag the extra file and ask separately before including it in any backup. Until approved, report it as excluded.

**Long tasks.** Give a brief update at a meaningful milestone or when the expected finish changes. Skip routine timed updates. An outage warrants an immediate notice even if no decision is needed.

**An ambiguous “Stop.”** If a backup and document review are underway, pause both first. Tell Michael which actions were paused and which submissions may already be in progress. Ask in a popup whether he meant the backup, the review or both. Wait for clarification and valid authority before any further work, including checking an uncertain result. Do not claim a cancellation or remote pause without confirmation. Before any retry, reconcile the actual outcome.

## Controls for authorized work

1. **Check what matters.** For a question, use the relevant current source. For a change, confirm the governing revision, role, execution host, destination and authority. Treat objective progress, a project pause and permission to act as separate facts. An old approval, copied record or dropdown value alone proves nothing about current authority.
2. **Respect approval limits.** Reuse valid approvals within their original scope and time. Hold affected work on expiry, cancellation, conflicting instructions or changed scope. A pending decision blocks only work that depends on it, unless Michael has asked to stop.
3. **Keep one writer.** Main confirms ownership where required. Serialize overlapping changes to one destination. If an operation may already have succeeded, inspect the result before retrying. Repair only missing evidence when authorized. Obtain independent verification for consequential governance, release and recovery work.
4. **Preserve enough to recover.** Share a backup when it covers every affected result. Keep separate earlier versions for independent rollback needs. Retain authorized consequential receipts as work occurs. Recommend a broader save at significant milestones, role transitions or uncovered gaps. Avoid repeated reminders.
5. **Report coverage first.** Use **Saved and verified**, **Already up to date**, **Partially saved** or **Unable to complete**. Name material exclusions, unresolved ownership and the next permitted action. A full result requires verified coverage. Existing coverage can suffice without a new copy.

## Minimum amendments for a later authorized change

The December 18 audit baseline informs this draft. Recheck live sources before any implementation.

| Source | Existing position | Proposed amendment |
| --- | --- | --- |
| Master Rules J30-R04, B2 | Routine internal recording can occur during inspection unless prohibited. | Default to no writes for ordinary inspection. Prompt immediately for verified repairs. Disclose a separately required receipt. Respect no-record instructions and hold only dependent work. |
| Master Rules, B4 and C2–C3 | Ownership, verification and separate protected permissions already exist. | Clarify grouped choices, new scope, shared destinations and the priority of a stop instruction. Retain approval limits and platform controls. |
| Operating Guide and role directory | The guide starts with Main. History 161 designates Laptop Command as primary. | After authorization, record the new contact decision while preserving the earlier entry. Keep existing hosts and role owners. Explain fallback notices, progress updates and stop clarification in the guide. |
| Refinery and recovery guidance | History 198 records a pause. Earlier objective labels and backup cutoffs can mislead a returning reader. | Explain how to reconcile current holds and later receipts. Reuse existing records. Leave detailed coverage and recovery procedures to 5B. |

**Git in this project.** Keep each approved development update and its log entry in one commit. Verify the remote commit and report its ID. Keep drafts separate from accepted decisions. A later, separately authorized operational adoption could reference the exact development commit in its own execution receipt. Git history alone cannot establish deployment or operational recovery.

## Acceptance criteria for later verification

The nine scenarios follow Michael’s preference questions in order.

| Scenario | Evidence needed to pass |
| --- | --- |
| 1. One missing receipt | Report and ask immediately after verification. No write before approval, no repeated effect. |
| 2. Progress spans chats | Include directly related, verified decisions within scope. Disclose any gaps. |
| 3. Shared draft viewed from the laptop | Main reviews it directly and replies once. No unnecessary dispatch or change of owner. |
| 4. Three verified results, one uncertain | One prompt lists the three repairs individually. The fourth stays open for investigation. |
| 5. Two messages and a backup | One popup where permitted, three independent choices. Each action respects its own approval and prerequisites. |
| 6. Extra file discovered | Original safe work proceeds. The additional file stays excluded pending separate approval. |
| 7. Computer unavailable during a save | Immediate notice, safe work continues, partial coverage reported if unresolved. On return, verify uncertain outcomes before retrying. |
| 8. Lengthy review | Brief milestone or revised finish updates. No routine timer interruptions. |
| 9. “Stop” during two tasks | Pause both first, disclose any unconfirmed effects, then clarify scope. No further work until clarified and permitted. |

Retain the earlier checks across these scenarios. Preserve the action ID, owner and correct execution host across devices. Keep expired or paused work on hold even if an objective reads active. Verify that grouped changes preserve each required rollback point.

Reuse applicable Stage 4 evidence. No operational exercise was run for this draft.

**Stopping point.** Review the proposed behavior and amendments. Stage 5B covers comprehensive saving and recovery, 5C covers practical acceptance including fresh-conversation recovery, and 5D covers release and preservation. Phone Command stays reserved for 3.1.1. Any operational transfer, implementation or testing requires separate authorization.
