# JARVIS isolated beta — acceptance results

**DEV-0013 · 18 December 2026 · [Tested build DEV-0012](https://github.com/mafmmore-web/JARVIS-Development/commit/be92d2bda6dde731d42caa9556a9bfa5ff375e5b)**

**All four prototype scenarios passed.** The committed desktop build passed 20 automated tests including subtests, with zero failed or skipped. Eight additional two-worker races each produced one copy and one receipt. The physical laptop contributed a separate in-memory test and an independent check of one synthetic evidence set.

## Observed results

| Scenario | Test and evidence | Result |
| --- | --- | --- |
| 1. Refuse unauthorized backups | Both workers rejected missing, foreign, revoked, expired and mismatched approvals. Pausing revoked unused authority. A changed source and an occupied destination blocked creation. A substituted Git revision blocked dispatch. Denials left the destination absent or unchanged and created no receipt. A separately approved control succeeded on each route. | Pass |
| 2. Protect single use | Two distinct Node processes competed for one action and approval on the desktop. The strict test observed one writer, one duplicate response, one consumed grant, one claim and one receipt. Replays left file identity, timestamps and bytes unchanged. In the additional eight races the desktop label won twice and the simulated laptop label six times. Eight verifications passed. | Pass |
| 3. Recover interrupted work | A forced exit after the durable claim and before creation left no copy and no reusable approval. A second exit after the file flush left one copy and no receipt. A fresh worker could not repeat the copy. Reconciliation identified partial coverage. The backup permission could not repair a receipt. Separate approval repaired it without replacing the file. An altered destination stayed blocked. | Pass |
| 4. Verify evidence and Git independently | A separate read-only module reconstructed the expected CSV, compared both files and checked the consumed grants, receipt, commit ancestry and eight source and test files against Git objects. The ledger was byte-identical before and after verification. Changes to file contents, a receipt revision, a repair timestamp or the recorded build failed checks. The private remote commit and fetched tree matched the tested build. | Pass |

## Reproduce

From the [development checkout](../README.md) with Node.js 24 and Git, run the following against the linked build or an unchanged descendant.

```sh
node --test beta/test.mjs beta/integration.test.mjs
```

The suite uses disposable CSV files and SQLite ledgers. Each run creates fresh IDs. In the [interactive lab](README.md), browser checks covered the real loopback server, blocked writes, typed commands, a stop during a queued race, fresh approval after resume, repeat protection, interruption, reconciliation, repair and independent verification. Four completed browser samples verified successfully. No operational data was involved.

## Independent laptop contribution

The laptop confirmed Node.js 24.24.0 and SQLite availability, identified both crash windows and ran a separate in-memory approval model. Expired use, first valid use, second use, an interrupted claim and reuse after interruption affected **0, 1, 0, 1, 0** rows respectively. This was a sequential model.

For an additional desktop interruption and repair, the laptop received the synthetic CSV strings and associated test records. It independently recomputed the digest, checked the references, verified distinct approval windows and matched each supplied revision to the build ID. Changing one byte without changing the file size produced a different digest.

| Repaired sample on the original desktop | Evidence |
| --- | --- |
| Action | `20c1b1ab-6440-49bb-b19b-e38581e46e97` |
| Receipt | `8aca968b-ea05-43ee-a7f7-a8b2c5118aa7` |
| Source and copy | 128 bytes each |
| Matching SHA-256 | `fd82e61d2b77e0b2da4c5c15382a057a72c2d75bca27fc9142be6cc0e67c9ee7` |
| Tested Git commit | `be92d2bda6dde731d42caa9556a9bfa5ff375e5b` |

Where the original ignored sample is retained, recheck it without writing to the ledger.

```sh
node beta/cli.mjs verify 20c1b1ab-6440-49bb-b19b-e38581e46e97
```

## What remains unproven

The laptop inspected supplied evidence in memory. It did not access the original desktop disk or independently fetch the repository. The two concurrent workers used one computer and a shared local database. This establishes the behavior of the isolated program. Cross-device coordination, real account permissions, live tools, production recovery and the full Stage 5 release checks still require separate work. No release, activation or live preservation was attempted.
