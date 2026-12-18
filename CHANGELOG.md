# Development log

## DEV-0001 | 2026-12-18 | Establish the private development workspace

- **Decision** Use a separate private repository for development and include Git in future change records. Operational JARVIS remains outside this scope.
- **Change** Created independent development history, a dedicated repository key, a file allowlist and local checks for the log and push destination.
- **Verification** Confirmed private visibility, the key fingerprint and access to the empty repository. In a disposable repository, the hooks accepted two valid commits and the intended destination. They rejected a missing entry, a rewritten entry, missing verification, a reused ID, a mismatched subject and an unrelated destination. Ignore rules excluded sample secrets and notes.
- **Recovery** This is the first development commit. Inspect it by DEV-0001 to reconstruct the starting files. Restore local hook settings from the README after a fresh clone.
