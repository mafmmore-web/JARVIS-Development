# Development workflow

Work only in this private development repository. Confirm the working tree, pending changes, current branch and both origin URLs before editing. The expected remote is `git@github.com:mafmmore-web/JARVIS-Development.git`. Check `git config --local core.hooksPath` for `.githooks`. Review hooks before enabling them on a fresh clone.

1. Read the latest log entry. Check origin for newer work before publishing. Reconcile differences without overwriting another writer's changes.
2. For each coherent, authorized update, append one entry to `CHANGELOG.md` using the next unused DEV number and the local date. Record the decision and scope, actual changes, verification and any gaps, and recovery steps. Distinguish drafts from accepted decisions. A decision alone may be logged when the user wants it preserved.
3. Include the entry and related files in the same commit. For new paths, update the allowlist deliberately. Stage explicit paths, review the full staged diff and run appropriate checks. Keep private keys, credentials, raw conversations, personal data and live operating records out. Respect no-record requests.
4. Begin the commit subject with the matching ID and a space. Keep separate protected decisions distinguishable. Correct past entries with a new record. Never bypass the hooks.
5. For authorized development work, push the reviewed commit explicitly to the intended branch on this repository. Verify the exact branch and full commit ID at origin. If the outcome is uncertain, check the remote before retrying. Report the ID, commit link, checks and any unsynced work. A local commit alone is not a verified GitHub save.

The development log governs this checkout only. Keep operational systems and other repositories untouched. No automatic background sync or operational deployment.
