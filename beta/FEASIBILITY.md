# JARVIS 3.2 — Two-computer feasibility

**DEV-0015 · 18 December 2026 · Isolated test · ChatGPT and Skydive**

**Hold protected cross-device work.** The desktop accepted a simulated laptop label as a valid route. A correct file and receipt can therefore point to the wrong physical computer. Require evidence from the executing device before reporting success.

## Scope

Tested the [DEV-0014 proposal](../proposals/jarvis-3.2.md) against the [unchanged beta](https://github.com/mafmmore-web/JARVIS-Development/commit/e4d215ce3a900f9147ad484dad3258993df09b2c). Used only synthetic content. No OpenClaw integration, operational work, live preservation, permissions change or deployment. The account was checked before the trials. The operator confirmed Skydive was visible on both computers. Visibility alone does not establish that a task ran.

## Desktop checks

| Check | Observation | Meaning |
| --- | --- | --- |
| Regression suite | 20 passed, 0 failed, 0 skipped with Node.js 24.24.0. | Local denial, single use, interruption, receipt repair and evidence checks still work. The two workers share one computer. |
| Host identity | A fresh synthetic grant was consumed with the laptop route in a desktop process. The CSV appeared on the desktop. The independent verifier accepted it. | **Physical host enforcement is missing.** This reproduces the beta's [documented simulation limit](README.md). |
| Restart while paused | A second sample was approved and paused. A new process found the pause intact and no valid grant. A subsequent attempt was blocked with zero copies. | Local pause persists. No claim of a system-wide Stop. |

To repeat the regression checks from the development checkout, run `node --test beta/test.mjs beta/integration.test.mjs`. For the host check, create a fresh sample with `node beta/cli.mjs new` and use that ID for `approve`, `backup <id> laptop` and `verify` on the same computer. Observe the actual local file as well as the receipt. Never substitute a real destination.

## ChatGPT on two computers

The desktop reached a separate laptop audit chat through ChatGPT remote control. The first request paused without creating files. The operator granted permission in the receiving chat. The laptop reported portable chassis and battery evidence, and its temporary comparison tag differed from the desktop's. This is useful test evidence and falls short of authenticated device identity.

| Check | Result |
| --- | --- |
| Laptop-only export | **Passed.** The laptop created a single synthetic one-page PDF for action `T-FC876F3C`. It verified the reviewed text and ID with pypdf and rendered the page using PDFium. The desktop development root and test folders had no matching PDF. |
| Duplicate creation | **Passed locally.** An exclusive second create at the same filename was refused. One unchanged 1,601-byte PDF remained. |
| Missing acknowledgement | **Passed in simulation.** A follow-up request reopened the receipt and PDF from disk in a new process. The ID, text and digest matched. A one-byte in-memory change failed the comparison. No copy or repair was needed. |

Both laptop reports gave SHA-256 `98616bdf91898bd2db2971519a9f0a11d4577d204836ec2b513d298a537900cd`. The desktop compared those reports without receiving the PDF. The second request simulated a missing reply. No real connection was interrupted. This demonstrated a supervised relay between two chats. It did not establish automatic routing or a shared single-use approval.

## Skydive on the desktop

The loopback console started with a fresh 128-byte synthetic workbook. A request without approval was denied. The operator corrected the initial attribution, so this event is evidence of a blocked request only. The console does not identify the input source.

**Pause retry — confirmed outcome, probable Skydive input.** After the instruction to use Skydive, a read-only query found one new pause. The operator confirmed they never clicked Pause and the desktop test runner issued no pause request to this sample. The source digest was unchanged, with zero approvals, copies or receipts. The console was then shut down. The event alone cannot identify the actor or establish cancellation on another device.

**Unverified at capture.** Independent attribution to Skydive, access to the same Main Chat from the laptop, automatic handoff and enforcement during an outage remain open.

## Decision

Keep OpenClaw deferred for supervised work. The next gap is physical host enforcement. Only a designated executor should hold write access. The lab puts approval and execution buttons on the same page, so its approvals cannot establish human identity. A human approval needs a path that screen automation cannot operate.

Before adoption, test stale authority, simultaneous requests from both physical computers, a simulated outage and loss of confirmation against the same protected destination. Repeat the denial through each enabled route. Require independent confirmation on the intended device and evidence that the other device remains unchanged.
