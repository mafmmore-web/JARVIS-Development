# JARVIS 3.2 — Do we need OpenClaw?

**DEV-0014 · Independent assessment · 18 December 2026 · Draft for review**

**Defer OpenClaw.** Start with one Main Chat in the ChatGPT desktop app, optional Skydive for supervised screen work, and a small service that enforces protected actions. The decisive question is whether the laptop can reach the same Main Chat and safely complete work on the correct computer. Test that before taking on another platform.

This recommendation assumes supervised, user-initiated use under [5A](stage-5a.md) and [5B](stage-5b.md). It preserves the five roles as distinct responsibilities with enforced limits. They need no standing five-way conversation.

## What each option buys

| Option | Benefit | Remaining gap | Verdict |
| --- | --- | --- | --- |
| Skydive alone | Speak or type while watching it operate apps. | I found no documented interface for enforcing JARVIS approvals, routing five roles across hosts or recovering interrupted actions. | Useful for supervised tasks only. |
| ChatGPT desktop with optional Skydive | Main Chat, supported remote access and local tools. Skydive handles visible app work. | Confirm account access, host identity and isolation. Build the protected action service. | **Test first.** |
| OpenClaw without Skydive | A desktop Gateway can host five separate agent profiles, local session stores, tool policies and remote clients. | Adds a service to maintain. The same JARVIS checks remain necessary. | Use if independent routing or control of session storage justifies it. |
| Both platforms | Adds live screen assistance to an OpenClaw deployment. | Two independent ways to act. An OpenClaw tool restriction cannot govern clicks in another app. | Defer. No direct Skydive integration is assumed. |

## The smallest practical design

**Main Chat** runs from the desktop and handles shared reviews directly. Keep one request, one owner and one final answer. From the laptop, try [ChatGPT remote connections](https://learn.chatgpt.com/docs/remote-connections) to the desktop. Availability varies by rollout. The host must be online, awake and signed in. A laptop viewing the desktop still executes there. [Cloud chat continuity](https://learn.chatgpt.com/docs/use-chatgpt-for-work) is a separate feature and does not prove local file access.

| Role | What it can do |
| --- | --- |
| Main Chat | Read authorized material, coordinate, request actions and report gaps. Cannot approve its own requests. |
| Desktop Command | Execute approved desktop operations through the desktop's restricted account. |
| Laptop Command | Execute laptop operations locally and serve as travel fallback. An outage grants no extra rights. |
| Configuration | Sole writer for approved rule and configuration revisions. Cannot grant itself privileges. |
| Status & Reference | Read verified sources, holds and receipts. Consequential checks still require a reviewer independent of the writer. |

**Example.** Ask Main from the laptop to review a draft and save a PDF there. Main reviews the draft. On request, a laptop-local tool retrieves the approved job from the desktop service over an authenticated private connection. Laptop Command verifies the host, revision and destination, writes the PDF and opens it to verify the result. If only a desktop export is available, return the review and report the PDF as outstanding. Test this handoff before assuming the two clients can coordinate.

**Outage.** Laptop Command reports the loss when detected. Continue only independently authorized local work. If chat is unavailable, use the last approved, dated offline guide. Hold shared changes. On request after reconnection, reconcile action IDs and destinations first. Nothing resumes automatically.

## What Skydive changes

[OpenAI announced Windows support on December 18](https://openai.com/index/meet-skydive/). Use [Skydive](https://learn.chatgpt.com/docs/features/skydive) to demonstrate steps, inspect a layout or format a disposable copy while watching. This avoids building custom screen automation. It can start acting mid-sentence. A brief review pause cannot establish affirmative approval.

Keep Skydive in a restricted session without protected accounts, approval controls or credentials. Start with typed requests and synthetic files. Screen content is processed live. OpenAI reports no retained screen video or microphone audio, but flagged interactions may leave text and action records. [Chats it opens have their own data settings](https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows). Keep it out of sensitive work if isolation cannot be proved.

## What still needs building

1. **One controlled route.** Offer narrowly defined actions through a [local MCP connection](https://learn.chatgpt.com/docs/extend/mcp) where supported. Only the designated executor gets destination access. [Subagents inherit permissions](https://learn.chatgpt.com/docs/agent-configuration/subagents). Derive role and host from authenticated connections. Reject a role name supplied by chat as proof. Test shell, browser, connectors and [Computer Use](https://learn.chatgpt.com/docs/computer-use) as separate routes.
2. **One decision per protected action.** Put recommended choices first in popups and group related decisions where possible. Bind each approval to the person, action ID, role, host, revision, destination and expiry. Sending a request and executing it need separate authority. Require human confirmation through a control that automation cannot operate. Recheck holds, revocation and scope at execution. Block when evidence is missing.
3. **One private action journal.** Reuse the [beta's single-use claim and reconciliation design](../beta/core.mjs) with one desktop SQLite writer. Serialize overlapping writes. Check the destination before declaring success. A lost reply blocks retries. Repair only the missing receipt with approval. A durable JARVIS Stop must block queued work across restarts, pause controllable tasks and disclose uncertain submissions before clarification. [Skydive Stop ends its current task](https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows). Test each stop path separately.

## Saving and accountability

Retain the [38 preferences](stage-5-review.md#coverage-of-the-38-design-preferences). Replace routine role check-ins, copied transcripts and parallel status trackers with one recovery index. Save concise decisions, owners, holds, next steps and verified cutoffs by source on request. Verify the files behind links. Allow one authorized follow-up capture. Report **Saved and verified**, **Already up to date**, **Partially saved** or **Unable to complete**. A verified copy without its required receipt is partial.

Keep policy, code, templates, synthetic tests and DEV entries in private development Git. Bind each release to the exact tested commit, dependencies and rollback point. Keep credentials, private files, conversations, operational receipts and backups outside Git. Preserve independently verified encrypted current and previous packages. Reconstruct inactive without Google, recheck live authority and preserve newer edits before selective restoration. Acceptance and activation remain separate decisions.

## When to reconsider OpenClaw

Use [v2026.12.15](https://github.com/openclaw/openclaw/releases/tag/v2026.12.15) as the comparison baseline if remote Main access fails, role routing demands manual relays or local session custody becomes essential. Test one loopback Gateway, [five profiles](https://docs.openclaw.ai/concepts/multi-agent), [private remote access](https://docs.openclaw.ai/gateway/remote), [restricted tools](https://docs.openclaw.ai/start/why-openclaw/policy-as-code) and [one-time approvals](https://docs.openclaw.ai/plugins/plugin-permission-requests). Keep the same action service. A Gateway shares [one trust boundary](https://docs.openclaw.ai/gateway/security). A [node](https://docs.openclaw.ai/nodes) depends on it. [Full archives](https://docs.openclaw.ai/cli/backup) can include sign-ins and restore stale approvals. Keep them out of the release package.

## First proof after authorization

[DEV-0001 through DEV-0013](https://github.com/mafmmore-web/JARVIS-Development/blob/f3f5eaadd841d8ca5d152b140c96b3246bb9e20d/CHANGELOG.md) establish the baseline. The [20 tests and eight additional races](../beta/RESULTS.md) used two workers on one computer. Either route could consume the grant. Laptop evidence checks did not prove host identity or distributed enforcement.

1. Confirm same-chat access on both computers and execute the laptop PDF example with synthetic files. Check wrong-host refusal and desktop outage.
2. Race two requests for one approved copy. Verify zero unauthorized changes through every route, one authorized copy, no duplicate after interruption and no restart after Stop. Test Skydive separately against a harmless restricted target.
3. Keep the simpler design if it passes. If routing fails, compare OpenClaw on the same test. If enforcement fails, hold the action and fix access first. Complete [5C's ten exercises](stage-5c.md) and [5D's independent reconstruction](stage-5d.md) before release review.

**Status.** Documentation and source review only. Account availability, integration and two-host behavior remain unverified. No implementation, transfer, operational change or release is authorized.
