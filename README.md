# JARVIS Development

[Open the development log](CHANGELOG.md) · [Browse commits](https://github.com/mafmmore-web/JARVIS-Development/commits/main)

This private workspace holds development proposals, decisions and changes. Operational JARVIS runs separately. Nothing here deploys automatically.

**[JARVIS 3.2 architecture assessment](proposals/jarvis-3.2.md)** · DEV-0014 compares ChatGPT, Skydive and OpenClaw. The draft recommends a two-computer trial before adding a Gateway.

**[Two-computer feasibility results](beta/FEASIBILITY.md)** · DEV-0015 separates ChatGPT and Skydive observations from the local beta checks and identifies the remaining enforcement gaps.

## Run the isolated beta

Follow the [one-time Windows enrollment and operator guide](beta/README.md) before opening [Start-JARVIS-Beta.cmd](Start-JARVIS-Beta.cmd). DEV-0016 binds synthetic backups and receipt repairs to the enrolled computer. The browser cannot issue approvals.

[Verified beta results](beta/RESULTS.md) · DEV-0013 records the four scenario outcomes, repeated races and independent laptop evidence check for build DEV-0012.

**[Stage 5 consolidated review and launch plan](proposals/stage-5-review.md)** · DEV-0011 compares all four drafts, maps the 38 preferences and identifies the implementation and evidence needed before launch.

## Proposals

- [Stage 5A — Simpler daily operation](proposals/stage-5a.md) · Draft 2 for review. DEV-0004 adds nine everyday preferences to the desktop-first direction in DEV-0002.
- [Stage 5B — Comprehensive Saving and Recovery](proposals/stage-5b.md) · Draft 2 for review. DEV-0006 incorporates nine preferences for everyday saves, interrupted work and recovery.
- [Stage 5C — Practical Acceptance](proposals/stage-5c.md) · Draft 2 for review. DEV-0008 incorporates ten choices and requires evidence of hard-coded enforcement, correct links and recovery from saved records alone.
- [Stage 5D — Release and Preservation](proposals/stage-5d.md) · Draft 2 for review. DEV-0010 incorporates ten choices covering release decisions, separate activation approval, offline recovery and retention of the previous verified version.

## How the log works

Each change has one DEV number. The log explains the decision, result, evidence and recovery steps. The matching Git commit records the files, author, time and previous version. A record for a draft preserves the draft's status. It grants no operational authority.

For example, find the setup commit and inspect the files it changed from the development folder.

```sh
git log --oneline --grep="^DEV-0001 "
git show --stat --oneline ":/^DEV-0001 "
```

## Recording a change

Append this format to [CHANGELOG.md](CHANGELOG.md). Use the next number and give each field a concrete answer.

```markdown
## DEV-0002 | YYYY-MM-DD | Short title

- **Decision** What was authorized and what remains open.
- **Change** What changed and why.
- **Verification** What passed, failed or remains untested.
- **Recovery** How to inspect or recover the earlier state.
```

Start the commit subject with the same ID, for example `DEV-0002 Review the contact proposal`. The commit ID comes from Git. There is no follow-up commit just to write a receipt for that commit. Confirm the published branch with `git ls-remote origin refs/heads/main` and compare its ID with `git rev-parse HEAD` when working on main.

## On a fresh clone

Review [the local hooks](.githooks/) and [the workflow](AGENTS.md). With the development identity configured, run the following in this checkout only.

```sh
git config --local core.hooksPath .githooks
git config --local push.default nothing
git config --local pull.ff only
```

Git runs the local checks during normal commits and pushes. They do not run for edits made directly on GitHub. Use this checkout for logged changes. The ignore file limits new files by default. Review staged changes for sensitive content before publishing.

For recovery, inspect an earlier version with `git show <commit>:<path>`. Compare it to current work before deciding whether to restore anything. Record any approved correction as a new change so the history remains visible.
