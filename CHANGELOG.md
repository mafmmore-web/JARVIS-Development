# Development log

## DEV-0001 | 2026-12-18 | Establish the private development workspace

- **Decision** Use a separate private repository for development and include Git in future change records. Operational JARVIS remains outside this scope.
- **Change** Created independent development history, a dedicated repository key, a file allowlist and local checks for the log and push destination.
- **Verification** Confirmed private visibility, the key fingerprint and access to the empty repository. In a disposable repository, the hooks accepted two valid commits and the intended destination. They rejected a missing entry, a rewritten entry, missing verification, a reused ID, a mismatched subject and an unrelated destination. Ignore rules excluded sample secrets and notes.
- **Recovery** This is the first development commit. Inspect it by DEV-0001 to reconstruct the starting files. Restore local hook settings from the README after a fresh clone.

## DEV-0002 | 2026-12-18 | Adopt desktop-first operation as the design direction

- **Decision** Michael agreed to retain five roles. Main Chat is the intended primary contact and coordinator. Laptop Command is the intended travel and fallback contact. This decision guides development only. The existing Laptop Command designation and all operational holds remain in force.
- **Change** Prefer Main from either device when reachable. Desktop Command and Laptop Command keep execution on their respective hosts. Configuration retains exclusive responsibility for approved governance changes. Status & Reference supplies evidence and recovery guidance. Switching devices transfers no authority. If Main is unavailable, use Laptop Command within its remit and reconcile outstanding work with Main on return.
- **Verification** Compared the decision with the agreed five-role arrangement, including laptop use with and without desktop access. This is a design review. No operational test, handover or reassignment took place.
- **Recovery** Look up DEV-0002 for the agreed direction and DEV-0001 for the preceding development state. Record revisions in a new entry. No operational rollback is needed.

## DEV-0003 | 2026-12-18 | Draft Stage 5A for review

- **Decision** Prepare a Stage 5A proposal using the agreed direction in DEV-0002. The proposed amendments, operational transfer, testing and implementation remain unapproved.
- **Change** Added [Stage 5A — Simpler daily operation](proposals/stage-5a.md) and linked it from the README. The draft covers switching computers, natural requests, approval boundaries, verification, record keeping and later acceptance criteria.
- **Verification** Checked the decision reference, document links, all five roles, eight request examples, four affected source groups and six acceptance scenarios. This was a document check only. Operational behavior remains untested.
- **Recovery** Compare this draft with DEV-0002 to isolate its files. Revise or withdraw the proposal in a later development commit while retaining the agreed direction unless Michael changes it.

## DEV-0004 | 2026-12-18 | Incorporate nine preferences into Stage 5A Draft 2

- **Decision** Michael selected nine preferences for everyday requests, permissions and interruptions. They guide the development proposal only. Operational roles and holds remain unchanged.
- **Change** Updated [Stage 5A Draft 2](proposals/stage-5a.md) and its README link. Defined direct reviews, related saves, immediate repair offers, grouped choices, separate approval for extra work, outage notices, milestone updates and pause-before-clarification behavior.
- **Verification** Matched all nine preferences to nine acceptance scenarios. Checked the five roles, existing holds, Markdown tables and revision links. No operational tests were run.
- **Recovery** [Draft 1 at DEV-0003](https://github.com/mafmmore-web/JARVIS-Development/blob/ab4b1fbd0fee8941d249a996e686ca4f64a4c329/proposals/stage-5a.md) remains available. Make any correction in a new development commit and preserve this entry.

## DEV-0005 | 2026-12-18 | Propose comprehensive saving and recovery

- **Decision** Michael requested a development-only Stage 5B proposal incorporating the desktop-first direction and nine Stage 5A preferences. No operational adoption, test, backup or restoration was authorized.
- **Change** Added [Stage 5B Draft 1](proposals/stage-5b.md) and linked it from the README. It defines manual save scope, selective coordination, four outcomes, source-specific recovery coverage, fresh-conversation recovery and future acceptance criteria.
- **Verification** Reviewed the nine preferences against the proposal and its nine future exercises. Checked links, table structure, the seven save steps, five recovery steps and four outcomes. Stage 5A Draft 2 remains unchanged. These checks cover the document only.
- **Recovery** Compare DEV-0005 with DEV-0004 to isolate the proposal, allowlist, README and log changes. Record revisions in a new development commit and retain this draft in Git history.

## DEV-0006 | 2026-12-18 | Incorporate nine preferences into Stage 5B Draft 2

- **Decision** Michael selected nine preferences for routine saves, interruptions and recovery. This development proposal grants no operational authority or permission to preserve or restore live data.
- **Change** Updated [Stage 5B Draft 2](proposals/stage-5b.md) and the README. Added milestone reminders, coverage times, concise decision summaries, deferred laptop checks, receipt repair, one follow-up pass, recovery briefings, selective restoration and independent release preservation.
- **Verification** Matched all nine preferences to proposed acceptance criteria. Checked document links, tables, all four coverage outcomes and unchanged Stage 5A content. No operational exercises were run.
- **Recovery** [Draft 1 at DEV-0005](https://github.com/mafmmore-web/JARVIS-Development/blob/9c5973c8e7ec34245eda3137415fd7b63953e28b/proposals/stage-5b.md) is preserved. Use a new logged commit for corrections.

## DEV-0007 | 2026-12-18 | Propose Stage 5C practical acceptance

- **Decision** Michael requested a development-only acceptance proposal based on the desktop-first direction and the 18 preferences from Stages 5A and 5B. The proposed exercises and verdicts remain open for review.
- **Change** Added [Stage 5C Draft 1](proposals/stage-5c.md) and its README link. Ten supervised exercises cover daily work, permissions, interruptions and fresh-conversation recovery. The proposal separates save coverage from acceptance and reserves independent release preservation for Stage 5D.
- **Verification** Checked all 18 preference references, ten exercises and pass criteria, four save outcomes, five roles, tables and local links. Both earlier drafts remain unchanged. No operational exercises were run.
- **Recovery** Compare DEV-0007 with DEV-0006 to isolate the proposal, allowlist, README and log changes. Record revisions in a new development commit.

## DEV-0008 | 2026-12-18 | Incorporate ten preferences into Stage 5C Draft 2

- **Decision** Michael selected all ten practical acceptance preferences and requested explicit hard-coded enforcement and link verification criteria. These are development requirements for review. Operational JARVIS 3.1 remains outside scope.
- **Change** Updated [Stage 5C Draft 2](proposals/stage-5c.md) and the README. The exercises require proof of blocked and authorized actions across available tools, correct links and rule application, proactive save advice, safe recovery, host checks, concise stop reports and one verified isolated recovery run.
- **Verification** Matched all ten preferences to their pass criteria. Checked the 18 earlier preference references, tables, local links and historical Git targets. Stage 5A and 5B remain unchanged. No live links, controls or operational exercises were tested.
- **Recovery** [Draft 1 at DEV-0007](https://github.com/mafmmore-web/JARVIS-Development/blob/2b99a79283bd71f1d1d3437282093fc20077719f/proposals/stage-5c.md) remains available. Record any correction in a new development commit.

## DEV-0009 | 2026-12-18 | Propose Stage 5D release and preservation

- **Decision** Michael requested a development proposal carrying forward the 28 preferences from Stages 5A, 5B and 5C. The release threshold, storage arrangement and refresh rules remain proposals. No release, storage destination or transfer was authorized.
- **Change** Added [Stage 5D Draft 1](proposals/stage-5d.md) and linked it from the README. It separates acceptance from activation and defines the evidence, private baseline, independent copy, verification without Google, major changes and rollback procedure.
- **Verification** Reviewed all 28 preferences against the draft. Checked the six release steps, four independent verification steps, five roles, coverage outcomes, tables, local links and Git history references. Earlier drafts are unchanged. No operational tests, archive creation or transfer took place.
- **Recovery** Compare DEV-0009 with DEV-0008 to isolate the proposal, allowlist, README and log changes. Revise or withdraw the proposal in a new logged commit.

## DEV-0010 | 2026-12-18 | Incorporate ten preferences into Stage 5D Draft 2

- **Decision** Michael selected all ten release and preservation preferences as the working design. He retains authority over release, activation, storage, transfers, restoration and retirement of each previous package.
- **Change** Updated [Stage 5D Draft 2](proposals/stage-5d.md) and the README. The draft defines minor exceptions, independent retesting, concise reports, separate activation approval, an encrypted offline package, isolated reconstruction, refresh timing, retention of the previous verified version and targeted rollback.
- **Verification** Matched the ten numbered choices to the agreed preferences and checked the 28 carried forward, release and recovery procedures, tables, local links and historical Git references. Stages 5A–5C remain unchanged. These checks covered the development documents only.
- **Recovery** [Draft 1 at DEV-0009](https://github.com/mafmmore-web/JARVIS-Development/blob/50e394dc8a608833e905291e2f428c1a45093640/proposals/stage-5d.md) remains available. Record any revision in a new development commit.

## DEV-0011 | 2026-12-18 | Review all four Stage 5 drafts and assess launch readiness

- **Decision** Michael requested a consolidated review, implementation priorities and a launch estimate. Git traceability and hard-coded controls are requirements for the intended system. This review authorizes no implementation, testing on JARVIS or activation.
- **Change** Added the [Stage 5 consolidated review](proposals/stage-5-review.md) and README link. It reconciles conflicting guidance, identifies enforcement and recovery gaps, consolidates evidence for 38 preferences and estimates the work remaining for a supervised launch.
- **Verification** Checked the first ten Git records against their commits, the four Draft 2s, 27 source ranges, preference and exercise mappings, links, tables and effort totals. The drafts remain unchanged. Runtime behavior, 5C acceptance and offline recovery remain unverified.
- **Recovery** Compare DEV-0011 with DEV-0010 to isolate the review, allowlist, README and log changes. Revise findings in a later logged commit and keep the cited baseline available.

## DEV-0012 | 2026-12-18 | Build the isolated JARVIS enforcement beta

- **Decision** Michael requested an isolated development beta and four enforcement checks, with the laptop contributing independent QA. Operational data, real backup targets, deployment and role changes stay outside scope.
- **Change** Added the [local console, command line and tests](beta/README.md). Two worker processes share a single-use approval, a durable claim and a fixed synthetic destination. Recovery reconciles the actual copy before separately approved receipt repair. An independent reader verifies both the evidence and Git build.
- **Verification** Preview checks covered denied writes, the worker race, both crash points, recovery and browser controls. The final build withheld a write before its files were committed. Strict full-suite and Git verification require the committed revision. The separate laptop model is not a physical two-host test.
- **Recovery** Stop the local process and retain the ignored samples for inspection. Compare with DEV-0011. Record corrections in a new commit. No operational rollback is involved.

## DEV-0013 | 2026-12-18 | Record isolated acceptance and laptop evidence checks

- **Decision** Preserve the post-commit results for the authorized prototype. These results apply to the synthetic beta and do not grant release or activation authority.
- **Change** Added [the acceptance report](beta/RESULTS.md) for [build DEV-0012](https://github.com/mafmmore-web/JARVIS-Development/commit/be92d2bda6dde731d42caa9556a9bfa5ff375e5b) with reproducible checks, interrupted-run evidence and limits of the two local routes.
- **Verification** All four scenarios passed. The clean committed build passed 20 automated checks, eight additional races and browser checks. The laptop separately tested an in-memory model and verified supplied synthetic evidence including a one-byte negative control. It did not run a distributed race. The tested commit and tree were verified on private GitHub.
- **Recovery** Use the linked build and report to repeat the suite with fresh samples. Retain the original result and append corrections in a later record. No runtime code changed in this entry.

## DEV-0014 | 2026-12-18 | Assess whether JARVIS 3.2 needs OpenClaw with Skydive

- **Decision** Reassess the OpenClaw direction in light of Skydive. Testing ChatGPT desktop first with optional supervised Skydive is a recommendation for review. No platform selection, implementation or operational change was approved.
- **Change** Added the [JARVIS 3.2 assessment](proposals/jarvis-3.2.md), its README link and one allowlist entry. Compared four options, retained five roles, identified controls required with either platform and defined when a two-computer trial would justify OpenClaw.
- **Verification** Matched DEV-0001 through DEV-0013 to their commits, checked the 38 preference mappings and confirmed the beta code and tests match DEV-0012. Checked links and tables against the development records and official OpenAI and OpenClaw sources. No runtime tests were run. Account availability, two-host enforcement, recovery and release remain unverified.
- **Recovery** Compare the proposal and navigation changes with DEV-0013. Revise or withdraw the recommendation in a new logged change. The prior proposals and beta are intact. No operational rollback is needed.

## DEV-0015 | 2026-12-18 | Test supervised desktop and laptop feasibility without OpenClaw

- **Decision** Run only the isolated two-computer trial using ChatGPT and Skydive. Keep protected cross-device work on hold. No implementation for live use, operational access, deployment or transfer was authorized.
- **Change** Added [the feasibility report](beta/FEASIBILITY.md), one allowlist entry and a README link. Documented the remote laptop export and readback, desktop console evidence and a host identity gap. No beta runtime changes.
- **Verification** All 20 local tests passed. The laptop reported one synthetic PDF, refused a duplicate and matched the receipt and digest on a fresh read. The desktop recorded a denied write and a later pause with zero copies. A separate desktop worker accepted a laptop label. Machine-bound authority and a race between physical devices remain unverified.
- **Recovery** Inspect DEV-0014 for the prior state. Repeat with fresh synthetic samples and a new action ID. Keep the test files outside version control and record corrections separately. No operational rollback is needed.

## DEV-0016 | 2026-12-18 | Bind isolated approvals and evidence to the enrolled computer

- **Decision** Implement computer identity and approval checks in the isolated beta. Keep OpenClaw, operational roles, credentials and live destinations outside the trial.
- **Change** Added [Windows enrollment and a separate operator command](beta/README.md), signed single-use grants and receipts, enforcement before claim and write, and device tests. Removed browser approval and resume. Both race workers must use the enrolled computer.
- **Verification** Five desktop preview checks passed for exclusive enrollment, stale and noninteractive approval, signed scope, a foreign device record and HTTP restrictions. Checked syntax, links, ignored identity storage and the staged changes. Full positive tests require the committed build. The trust boundary is the local Windows user.
- **Recovery** Compare with DEV-0015. Keep old samples isolated. Do not move enrollment files or reuse old approvals. Use a fresh checkout and enrollment if the profile changes. Record any correction separately.

## DEV-0017 | 2026-12-18 | Correct the sample identifier check

- **Decision** Require the actual validation error before counting the isolated console test as passing.
- **Change** Restored the missing `runDir` import in the integration test, checked a valid sample path and required the specific refusal for an invalid identifier. Runtime behavior is unchanged.
- **Verification** The initial desktop run reported 28 passes, but review found that a missing import could satisfy the old generic exception assertion. The corrected console test passed on the enrolled desktop. A separate interactive decline left no approval, copy or receipt. Repeat the full suite on both computers using the corrected sources.
- **Recovery** Compare the test with DEV-0016. Keep the stricter assertion for future builds. No operational rollback is needed.
