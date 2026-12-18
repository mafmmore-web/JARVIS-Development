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
