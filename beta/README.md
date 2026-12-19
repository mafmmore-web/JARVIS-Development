# JARVIS · Isolated backup beta

This is a local, working prototype of the four checks from the [Stage 5 review](../proposals/stage-5-review.md). It acts only on a freshly generated two-row CSV workbook. Each run has one fixed destination, one action ID and a private test ledger. No operational folders, account access, Google services, SSH keys, chat integrations or live backup destinations are required.

## Start

On Windows, double-click [Start-JARVIS-Beta.cmd](../Start-JARVIS-Beta.cmd) in the development checkout. It opens the local console in your browser. Keep the console window open and press Ctrl+C there to stop the server. Alternatively, in the development directory run the following with Git and Node.js 24 on PATH. No installation of packages is required.

```sh
node beta/server.mjs
```

Open the printed loopback URL. Each launch uses a new port and sample. To reopen a run, expand **Full identifiers and checksum**, copy the full run ID and use `node beta/server.mjs --run <sample-id>`. Previous samples stay on this computer. Closing the page alone does not stop the server.

### Try the four scenarios

| Scenario | Try this | Expected outcome |
| --- | --- | --- |
| 1 · Unauthorized backup | Without approval, choose **Test blocked write**. | Zero copies and receipts. The attempted action is visible in the lab activity log. |
| 2 · One use across two workers | Choose **Approve one copy**, **Race both**, then **Race both routes**. Try a repeat write. | Two local Node processes compete. One wins. One copy and one receipt survive the repeated attempt. |
| 3 · Lost confirmation | Choose **New sample**, approve, select **Lose confirmation** and interrupt. Reopen the run if desired. Choose **Reconcile backup**, then **Approve and add receipt**. | The worker exits after flushing the copy. Reconciliation reports partial coverage. A separate repair approval adds only the receipt. |
| 4 · Independent evidence | After a completed or repaired run, choose **Verify independently**. | A separate read-only verifier checks the actual files, approval history, receipt and full Git revision. Expand the identifiers to inspect the evidence. |

**Main** recognizes exact local commands. “Check the logs” and “Continue where we left off” read state. “Save everything” and “Back up” request a single backup of this sample only. “Stop” pauses the sample and revokes unused approvals. Resume never reissues an approval. Help or an unknown phrase shows the command list. The command box does not send free text to an AI service.

## Run the automated checks

Run these commands from the nested development checkout. A plain download without Git history cannot verify a build.

```sh
node --test beta/test.mjs beta/integration.test.mjs
node beta/cli.mjs help
```

The suite includes expired and revoked approvals, changed sources, occupied destinations, simultaneous workers, two forced process exits, server restart, paused dispatch, receipt-only repair and altered evidence. The preview UI can be inspected before committing. Protected writes require the eight source and test files to match the recorded Git revision. A later documentation-only commit does not invalidate an existing run. Use a fresh sample after a code change.

For terminal use, start with `node beta/cli.mjs new`. Pass the resulting ID to `node beta/cli.mjs <command> <sample-id>`. Available commands include `state`, `approve`, `revoke`, `backup`, `race`, `interrupt`, `reconcile`, `repair`, `pause`, `resume` and `verify`. The repair command explicitly grants and applies one receipt-only approval. A blocked or unconfirmed result sets a nonzero exit status.

## Enforcement and limits

- **Claim before writing.** Both routes use the same SQLite transaction to check scope, revision, expiry, revocation, pause and prior consumption. The winner commits its claim before creating the file. The browser grants one use for five minutes. No command can supply a different source or destination.
- **Interruption.** The winner rechecks authority and the original synthetic bytes before exclusive creation. A crash after the claim can leave the outcome uncertain. A matching destination can be reconciled without a second write. A missing or different file stays blocked. Start a new disposable sample to try again. No automatic deletion or retry occurs.
- **Evidence.** The read-only checker independently reconstructs the expected sample, reads the actual backup, compares byte counts and SHA-256 digests, checks the single receipt and consumed grants, and compares source bytes with Git objects. Local Git checks require no network. Remote publication is verified separately through the development workflow.
- **Scope.** Desktop and laptop are route labels on one computer. This exercise does not demonstrate distributed coordination, a second authenticated machine or protection against a user with direct access to the files. Any local user able to reach the console is a trusted lab operator. The synthetic approvals are not identity checks. The verifier is independent code on this machine and cannot certify the operating environment.
- **Data.** Samples, including intentionally damaged test cases, stay under ignored `beta/.runs/<sample-id>/`. The three files are `workbook.csv`, `backup.csv` when present and `ledger.sqlite`. Never point this beta at real data or expose the local server to a network. Keep the entire sample directory out of Git.

Nothing in this prototype releases or changes operational JARVIS 3.1.
