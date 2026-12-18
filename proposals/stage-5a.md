# Stage 5A — Simpler daily operation

**Draft 1 for Michael’s review · 18 December 2026 · DEV-0003**

**Agreed direction.** [DEV-0002](https://github.com/mafmmore-web/JARVIS-Development/commit/5eb315ba88eac9d3229d1d26961be63306a66661) keeps five roles and makes Main Chat the intended everyday contact from either computer.

**Current position.** Laptop Command retains its existing primary-contact designation. Stage 5 remains paused. This draft changes no assignment, rule, permission or operating record. Its purpose is to settle how ordinary requests should work before anyone implements them.

## One request, one reply

Start with Main whenever it is reachable. The conversation that receives a request keeps responsibility for reporting the result. It handles permitted direct work itself and involves other roles only when their authority, evidence or execution is needed. Michael should receive a short result and any decision that genuinely needs his attention.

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
- **Desktop unavailable.** Laptop Command can inspect accessible sources and handle independently permitted work. Hold anything requiring Main’s allocation, Configuration, desktop access or evidence that cannot be verified. Keep the original owner attached to unfinished actions.
- **Back at the desktop.** On request, Main compares the latest shared checkpoint with newer authorized laptop evidence. Match action IDs, check destinations for uncertain outcomes and report conflicts before doing more. Where evidence is missing, identify the smallest outstanding check. A return to Main renews no approval.

**Example fallback reply**

> Partially saved. I verified the laptop notes and shared records. The desktop export is still unconfirmed. When Main is available, it should check the destination before anyone repeats the export.

## How everyday requests should work

| Michael says | Proposed response |
| --- | --- |
| “Check the logs.” | Inspect and report. Make no repair or routine entry by default. |
| “Save our progress.” | Preserve the current task and necessary dependencies within authority. |
| “Save everything.” | Account for all relevant roles and sources across the authorized system. Identify gaps and verify coverage. |
| “Back everything up.” | Check existing recovery coverage. Create only needed, authorized copies. |
| “Make sure everything is up to date.” | Compare current evidence. Resolve permitted differences and flag decisions that need authority. |
| “Get everyone on the same page.” | Establish the alignment needed. Distinguish available records, retrieval, delivery, acknowledgement, agreement, application and verified results. |
| “Save and shut it down for now.” | Preserve authorized progress, disclose gaps and pause work even if saving is incomplete. Leave the computer running. |
| “Continue where we left off.” | Recover context, check holds and identify the next permitted step. Keep paused work paused. |

Select the scope first — current task, related work or whole system. Decide separately whether fresh contact is necessary. Use existing evidence where sufficient. A broad request never grants permission for unrelated actions or individual cross-chat sends.

## Controls that should stay out of Michael’s way

1. **Check what matters.** For a question, use the relevant current source. For a change, confirm the governing revision, role, execution host, destination and authority. Treat objective progress, a project pause and permission to act as separate facts. An old approval, copied record or dropdown value alone proves nothing about current authority.
2. **Combine compatible work.** Present protected decisions together when possible, with a separate choice for each send and each protected action. Respect platform prompts and the sending chat’s permission requirements. Reuse valid approvals only within their original scope and time. Stop affected work on expiry, cancellation, conflicting instructions or changed scope.
3. **Keep one writer.** Main confirms ownership where required. Serialize overlapping changes to one destination. If an operation may already have succeeded, inspect the result before retrying. Repair only missing evidence when authorized. Obtain independent verification for consequential governance, release and recovery work.
4. **Preserve enough to recover.** Share a backup when it covers every affected result. Keep separate earlier versions for independent rollback needs. Retain authorized consequential receipts as work occurs. Recommend a broader save at significant milestones, role transitions or uncovered gaps. Avoid repeated reminders.
5. **Report coverage first.** Use **Saved and verified**, **Already up to date**, **Partially saved** or **Unable to complete**. Name material exclusions, unresolved ownership and the next permitted action. A full result requires verified coverage. Existing coverage can suffice without a new copy.

## Minimum amendments for a later authorized change

The December 18 audit baseline informs this draft. Recheck live sources before any implementation.

| Source | Existing position | Proposed amendment |
| --- | --- | --- |
| Master Rules J30-R04, B2 | Routine internal recording can occur during inspection unless prohibited. | Default to no writes for ordinary inspection. Disclose a separately required receipt. If recording is prohibited, respect it and hold only dependent work. |
| Master Rules, B4 and C2–C3 | Ownership, verification and separate protected permissions already exist. | Clarify combined presentation, shared-destination sequencing and outcome checks. Retain original approval limits and platform controls. |
| Operating Guide and role directory | The guide starts with Main. History 161 designates Laptop Command as primary. | Publish one consistent contact and fallback rule after authorization. Record the effective decision in live history, preserving the older entry. Keep the existing hosts and role owners. |
| Refinery and recovery guidance | History 198 records a pause. Earlier objective labels and backup cutoffs can mislead a returning reader. | Explain how to reconcile current holds and later receipts. Reuse existing records. Leave detailed coverage and recovery procedures to 5B. |

**Git in this project.** Keep each approved development update and its log entry in one commit. Verify the remote commit and report its ID. Keep drafts separate from accepted decisions. A later, separately authorized operational adoption could reference the exact development commit in its own execution receipt. Git history alone cannot establish deployment or operational recovery.

## Acceptance criteria for later verification

| Scenario | Evidence needed to pass |
| --- | --- |
| Same task viewed on both computers | Same owner and action ID, correct execution host, no duplicate dispatch or unnecessary approval. |
| Desktop unavailable, then restored | Accurate partial report, no assumed authority and a destination check before resuming any uncertain action. |
| Inspection followed by a repair request | No unsolicited write during inspection. Any repair has its own authority and verified result. |
| Related changes with different risks | One concise decision request, distinguishable approvals and sufficient rollback coverage for each change. |
| Expired approval or paused objective marked active | Affected execution stays held. Unrelated permitted work can proceed. |
| Completed result with a missing receipt | Existing effect confirmed once. Only the authorized record is repaired. |

Reuse applicable Stage 4 evidence. No operational exercise was run for this draft.

**Stopping point.** Review the proposed behavior and amendments. Stage 5B covers comprehensive saving and recovery, 5C covers practical acceptance including fresh-conversation recovery, and 5D covers release and preservation. Phone Command stays reserved for 3.1.1. Any operational transfer, implementation or testing requires separate authorization.
