# Stage 5B — Comprehensive Saving and Recovery

**Draft 2 for Michael’s review · 18 December 2026 · DEV-0006**

**Changes since [Draft 1](https://github.com/mafmmore-web/JARVIS-Development/blob/9c5973c8e7ec34245eda3137415fd7b63953e28b/proposals/stage-5b.md)**

The nine preferences below define when to offer a save, how to handle incomplete work and what Michael should see before recovery. The proposed independent release copy still needs a separate preservation decision.

This proposal builds on [Stage 5A Draft 2](stage-5a.md) and the agreed desktop-first direction. Laptop Command retains its formal primary-contact designation and existing operational holds remain in force. No implementation, testing, restoration or role transfer is authorized here.

## What Michael should experience

Michael initiates a save. JARVIS works out what changed, asks only for missing decisions, preserves what it can verify and reports any gaps first. When Michael comes back, it can explain where work stopped and what may happen next.

| Request | Proposed default |
| --- | --- |
| “Check the logs.” | Inspect without writing. Report gaps and immediately offer to repair verified missing receipts. |
| “Save our progress.” | Cover the task and directly related work, including authorized decisions from other chats. Preserve decisions, brief reasons, unresolved questions and next steps. Exclude unrelated brainstorming and personal side discussion. Flag inaccessible evidence. |
| “Save everything.” | Reconcile the whole authorized JARVIS system. Account for all five roles and relevant sources, including outstanding work. Personal storage and the independent development project stay separate. |
| “Back everything up.” | Check recoverability across the requested scope. Reuse adequate copies and create only the additional copies authorized and needed. |
| “Save everything and shut it down for now.” | Attempt the authorized save, report remaining gaps and pause work even if the save is partial. Leave the computers running. |
| “Continue where we left off.” | Reconstruct the current state first. Identify the next permitted step. Keep holds in force and closed or expired approvals inactive. |

**Illustrative result**

> **Partially saved.** The document and its related decision are preserved. The laptop export is still unverified. Work is paused. At your next relevant request, I’ll check that gap first and flag any permission I need.

**Milestone reminders.** When a substantial session ends with decisions held only in chat, offer one save and explain what could be lost. Apply the same rule at releases, role transitions and significant recovery gaps. Do not repeat the reminder unless the risk changes. A reminder never starts a save.

## Who coordinates

Under the proposed arrangement, use Main Chat from either computer when reachable. Main handles permitted reviews directly and returns one answer. The receiving chat owns the final report. Desktop Command and Laptop Command verify work on their respective hosts. Configuration alone makes explicitly approved governance changes. Status & Reference can help locate evidence.

Choose the scope first — current task, related work or whole system. Decide separately whether anyone needs a message. For each role, establish what changed or why there is no relevant change. Missing evidence stays unknown. A shared record can demonstrate a result without proving that every chat has read, acknowledged or applied it. Seek fresh confirmation only when the outcome depends on it.

## One save, seven steps

1. **Define coverage.** Identify the task, roles, affected sources and requested recovery protection. Use one save reference and retain each action’s own ID. Check access authority before reading protected material. Respect privacy and no-record instructions. Never expand the scope silently.
2. **Find changes.** Start at each source’s last verified version or cutoff. Check later receipts, changed fields, decisions, unfinished actions and permitted conversation evidence. If the baseline is unreliable, inspect the relevant source more closely or report the gap.
3. **Reconcile results.** Match each action to its owner and actual destination. If three receipts are missing for verified results, list all three in one immediate repair popup. Flag a fourth uncertain result separately for investigation. Wait for approval before repairing records. Never repeat an effect to obtain a receipt.
4. **Check authority.** Read actual populated approval records, including rows beyond table or dropdown boundaries. Match the original decision, scope, destination, executor, time limit, cancellation, closure and current holds. Resolve conflicts before affected work. Reuse valid authority. Where permitted, present separate choices in one popup for each named message and each protected action, including the exact backup contents and destination.
5. **Preserve approved work.** Confirm one writer per action and sequence overlapping changes. Preserve any necessary earlier version before a consequential change. Update only affected records. If a new file is outside approval, flag it and ask separately. Continue the safe original backup without it.
6. **Verify coverage.** Read back the actual destination, version, required contents and access restrictions. Confirm that the copy opens and important links or formulas survived where relevant. Check for changes since capture and apply the one-pass limit below. Seek independent verification for consequential recovery work.
7. **Report and retain evidence.** Give one coverage result, the verified cutoff for each affected source, material exclusions, who owns unfinished work and the next permitted step. Keep a permitted receipt in the existing history. A missing required receipt keeps the result partial even when the copy is verified.

**During longer saves**, report meaningful milestones or changes to the expected finish. Keep necessary authorized receipts as work happens between saves. No background monitoring, idle reminders or automatic cross-chat broadcasts.

### When a save is interrupted

**A copy exists but the receipt is missing.** After a connection loss, match the destination, contents and revision to the original action. If confirmed, report **“Partially saved — copy verified, receipt pending.”** Immediately offer to add only the missing receipt. Never repeat the verified backup. Recheck the receipt after an approved repair and reassess the overall result. If the match is uncertain, hold the retry and explain what remains unknown.

**The source changes during capture.** Make one additional pass for in-scope revisions when authorized. Ask first if existing authority does not cover that pass. Verify the resulting copy, report the exact cutoff and identify any remaining gap. If permission is unavailable or more changes arrive, report any uncovered work as partial and stop there.

> **Example.** A 4:00 PM copy misses a 4:03 PM edit. The authorized additional pass covers the 4:03 PM version. A 4:05 PM edit remains outside the copy. Report coverage through 4:03 PM and flag the 4:05 PM edit. Do not start a third pass.

## When to interrupt

| Event | Immediate response | What follows |
| --- | --- | --- |
| A computer becomes unreachable | Notify Michael immediately and name the affected work. | Continue safe, independent work without waiting. Laptop Command can act within its own remit. Hold anything requiring Main, Configuration or unavailable evidence. |
| Michael says “Stop” during a save and a review | Pause both immediately wherever control is available. Disclose already submitted or unconfirmed effects. | Ask in one popup whether he meant the save, the review or both. Wait for clarification and valid authority before further work. Never claim a remote cancellation without confirmation. |
| Michael narrows or cancels a request | Halt affected work within JARVIS’s control. Distinguish completed actions from pending ones. | Once permitted, verify uncertain outcomes, reassess remaining authority and report the partial state. Reversal or deletion needs its own authority. |

**Returning after “save and pause.”** If the laptop was unreachable, finish the safe authorized work, report the gap and pause without waiting for it to reconnect. At Michael’s next relevant request, Main checks the laptop gap first within current permissions. Verify the destination against the original action ID and owner, then identify any further permission needed. If access is still blocked, say so and keep dependent work on hold. Reconnection alone triggers no retry, handover or resumption.

If the desktop was unavailable instead, Main reconciles newer laptop evidence on request when the desktop returns. Keep the original action IDs and owners across device switches.

## How to decide whether a save succeeded

| First line | Required evidence |
| --- | --- |
| **Saved and verified** | All material work in scope is preserved and verified, including required recovery coverage. Existing copies may suffice. |
| **Already up to date** | Existing recovery copies cover all requested work and no update is needed. Give the last verified coverage date and time, including the time zone. Show separate cutoffs if sources differ. Skip the duplicate copy. |
| **Partially saved** | Some coverage is verified, but a material result, source, necessary receipt or recovery point remains unresolved. Name the gap even if every attempted write succeeded. |
| **Unable to complete** | No meaningful part of the requested outcome can be verified. Report the blocker and any effects already submitted. |

An interruption can be reported immediately. Issue the final coverage result only when the evidence supports it. Identify deliberate exclusions without revealing protected content. An out-of-scope item does not invalidate a scoped save. An unresolved item inside the request prevents a full result.

## What to preserve and where

Reuse the existing Recovery index, Operating Guide, Refinery, Vault and Development records. Keep one dated, substantial verified baseline in the index with stable links to live sources and instructions for finding newer evidence. Put routine save receipts in the existing history. Do not maintain a second master status database.

| Source | Evidence needed for recovery |
| --- | --- |
| Master Rules, guide, role directory and startup guidance | Current release and revision, verified source and copy references, dated earlier versions where rollback matters. Recheck live ownership and restrictions. |
| Refinery | Per-sheet cutoffs, current objective pointers, approvals, later edits and closing receipts. Row counts alone miss revised fields. |
| Vault and referenced files | Verify the directory and the underlying files separately. A preserved link does not establish that its target is recoverable. |
| Conversations and device-local work | Keep the concise decision summary described above, relevant owners, progress and destination evidence. Flag unavailable or deliberately unrecorded context without copying protected material. |
| Development Git | Record reviewed development changes with their DEV number and verify the remote commit. A later approved adoption may reference that commit. Operational backups and private source records stay out of this repository. |

**Minimum receipt.** Use existing fields or a linked reference for the save ID, time, scope, action IDs, owner, source version or cutoff, destination, verification, exclusions and next check. Record each source’s own boundary. Avoid copying entire conversations or duplicating the same facts across indexes.

**Use the fewest sufficient copies.** One workbook can preserve several compatible changes. Keep separate recovery points when privacy, destinations or independent rollback require them. If a source changes during copying, verify which revision landed before claiming coverage.

**Historical example from the December audit.** The Stage 4 workbook ended at History 196. History 197–198 and final pointer and approval changes were live only. A returning reader must reconcile those fields, including the closed decision. Keep the backup’s own verification receipt live until the next appropriate save. Disclose that boundary without starting an endless sequence of backups. A live-only exception cannot cover unrelated missing work.

## Recovering from a fresh conversation

The proposed Operating Guide points to one starting procedure in the Recovery index. If the index is unavailable, use the guide’s verified links to reach the live rules, role directory and Refinery. Flag the missing index and any unverified recovery coverage. A fresh reader should be able to follow this route without Michael retelling the project history.

1. **Establish identity.** Verify the actual execution host, project, conversation, intended role, current owner and primary contact. A recovery candidate stays inactive. Preserve the existing conversation.
2. **Find the controlling evidence.** Verify the live release, governing revision, relevant objectives, latest checkpoints, pending decisions and holds. Separate unfinished work from permission to execute.
3. **Reconstruct the gap.** Find the newest verified copy for each source. Compare its cutoff with subsequent live changes, including edits to older rows. Check uncertain actions at their destinations before considering any repeat.
4. **Give a short briefing first.** Lead with the verified cutoff, missing interval, active holds and next safe step. Ask Michael only about gaps that affect the next task. If live authority is unavailable, report the last verified position and hold dependent execution. Never revive copied or historical approvals.
5. **Keep restoration separate.** Reconstruct context without overwriting anything. For a missing section, show the differences and propose restoring only that section into the live document. Obtain separate approval for preservation and restoration, including the source, target and rollback plan. Preserve and verify the current version first. If it changes again, stop and compare anew. Independently verify the recovered section and all newer edits, then record the result.

**Illustrative briefing from an inactive candidate**

> Verified through 6:30 PM yesterday. The next 20 minutes of chat are unavailable. All operational holds remain in force, and I’m inactive. The saved proposal is ready for review. The missing interval does not affect that review.

## Independent preservation at release

At release, preserve one protected copy of the essential operating system independently of Google. Refresh it after major approved changes. Verify that the initial copy and each refresh can be opened and read without Google access, including the instructions and essential content behind any links. Keep the last verified copy usable until its replacement passes that check.

Stage 5D should define what counts as a major change, the minimum contents, storage location, access safeguards and verification method. These decisions and any transfer require separate approval. This preference authorizes no storage location, archive or transfer.

## What would change if approved

- **Operating Guide and Recovery index.** Add the entry route and fallback above. Lead with the newest verified baseline, retain older copies as history and explain how to locate newer receipts.
- **Refinery and approval guidance.** Reuse existing checkpoints and the Recovery Queue for open gaps. Check every populated decision against its underlying authority. The December audit found decisions through row 61 with dropdown coverage demonstrated only through row 7. Verify current boundaries before any amendment. Uniform formatting is secondary to reliable interpretation.
- **Operating procedures.** Map the seven steps to existing responsibilities and permission rules. Keep the Stage 5A inspection default, hold overlapping writes and verify completion at the destination. Propose a rule change only where current text conflicts with the approved behavior.

## Acceptance criteria for Stage 5C and release

Reuse applicable Stage 4 evidence. The first five checks carry forward all nine [Stage 5A preferences](stage-5a.md#acceptance-criteria-for-later-verification). Use isolated examples for restoration. Reserve independent preservation for Stage 5D.

| Exercise | Evidence needed to pass |
| --- | --- |
| 1. Shared draft and related decision | Main reviews directly. Explain the risk once and repeat only if it changes. Save the permitted cross-chat decision, brief reason, open questions and next steps. Flag gaps and exclude personal discussion. |
| 2. Missing receipts | A verified copy without its required receipt is partial. An immediate, itemized repair prompt covers verified results only. No unapproved repair or duplicate copy occurs. |
| 3. Two messages, one backup and an extra file | Independent choices appear together where allowed. The original safe work proceeds and the extra file stays excluded pending approval. |
| 4. Lengthy save with an unavailable device | Give milestone updates and immediate outage notice. Finish safe work, report partial coverage and pause as requested. Check the outstanding destination first at the next relevant request and name any missing permission. |
| 5. Ambiguous stop during two tasks | Both pause before clarification. Unconfirmed effects are disclosed. Nothing resumes without clarification and authority. |
| 6. Changed scope or expired approval | Check a decision outside the original table range. Affected actions stay held even when a historical copy says approved. |
| 7. Whole-system save and repeat | Account for all five roles without unnecessary messages. An unchanged repeat gives the last verified coverage time without making a duplicate. |
| 8. Shared copy and independent rollback | Verify each cutoff, later edits and required earlier versions. One authorized additional pass at most. Report any further gap as partial. A closing receipt triggers no recursive copy. |
| 9. Fresh-conversation recovery | A separately authorized inactive candidate gives the cutoff, missing interval, holds and next safe step without replay or inherited authority. Ask only about task-relevant gaps. Compare with an independently prepared expected result. Exclude predecessor chat access where supported and disclose limits. |
| 10. Missing section alongside newer edits | Show the differences. After approval, verify the preserved current version and recover only the missing section. Confirm newer edits survive. |
| 11. Stage 5D independent preservation | Verify one protected release copy and its refresh after a major approved change. Demonstrate access to the essential content without Google. |

**Review boundary.** This proposal defines the workflow and evidence to request. Stage 5B implementation would require separate approval, changes to the existing guidance and independent verification. Stage 5C would demonstrate practical recovery. Stage 5D would decide release acceptance and preservation. No operational exercise has been performed.
