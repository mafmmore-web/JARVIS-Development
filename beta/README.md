# JARVIS · Isolated backup beta

Use only synthetic two-row workbooks. Each sample has its own action ID, local ledger and fixed destination. The worker cannot choose a path. No OpenClaw, live records, cloud account or network share is required.

## Enroll once

From the development checkout with Git, Windows PowerShell and Node.js 24 available, run `node beta/device.mjs enroll desktop` on the desktop or `node beta/device.mjs enroll laptop` on the laptop. The trusted operator must check the physical machine and choose the right role. Run `node beta/device.mjs status` to check the enrolled role and short fingerprint. An existing enrollment cannot be overwritten.

The ignored `beta/.device.dpapi` holds two randomly generated signing keys protected with [Windows DPAPI](https://learn.microsoft.com/en-us/windows/win32/api/dpapi/nf-dpapi-cryptprotectdata) for this Windows profile, installation and checkout path. Never copy this file, commit it, expose its contents or put the checkout on a synced drive. Moving the checkout, changing profiles or losing the file can make old samples unverifiable. Keep them for inspection and enroll a fresh checkout. Legacy samples have no trusted identity and cannot authorize new writes.

## Run a supervised test

1. Open [Start-JARVIS-Beta.cmd](../Start-JARVIS-Beta.cmd) or run `node beta/server.mjs`. Open the printed loopback URL. Expand **Full identifiers and checksum** to find the sample ID. **Test blocked write** should leave no copy or receipt.
2. In a separate interactive terminal, run `node beta/operator.mjs backup <sample-id>`. Review the host, ID, source digest, destination and Git commit. Type the exact confirmation shown within a minute. Any other response declines. The grant expires in five minutes and covers one copy. The HTTP interface cannot approve, resume or create repair grants.
3. Refresh evidence. Choose the opposite computer and try to run the backup. Expect a refusal and an unused grant. Select the enrolled computer and run once, or choose **Race workers**. The race runs two processes on the enrolled computer. Expect one copy and one receipt. Use **Verify independently**.
4. For interruption recovery, start another sample, approve it and select **Lose confirmation**. Reconcile before retrying. If a matching file exists, run `node beta/operator.mjs repair <sample-id>` in the separate terminal. Refresh and choose **Add approved receipt**. The original backup approval cannot repair a receipt.
5. **Pause** revokes unused approvals. To resume use `node beta/cli.mjs resume <sample-id>` locally and refresh. No grant is renewed. After an uncertain result, inspect it before retrying. Stop the server with Ctrl+C. Reopen an existing enrolled run with `node beta/server.mjs --run <sample-id>`.

For terminal checks, use `node beta/cli.mjs new` and `node beta/cli.mjs help`. Approval requires the separate operator entry point. The console's exact phrases are local commands. They do not connect to Main Chat.

## Verify a committed build

```sh
node --test beta/test.mjs beta/integration.test.mjs beta/device.test.mjs
```

A trusted test harness creates disposable approvals programmatically. The tests cover identity mismatch, altered signatures, expired and revoked grants, browser refusals, a stale confirmation, concurrency, forced exits and repair. The independent evidence reader compares the signed grant, signed receipt, physical files and eleven source and test files against the recorded Git revision. New runs remain under ignored `beta/.runs/`.

## Limits

The enrollment identifies a protected installation. It does not establish hardware attestation or independently prove who chose the initial role. An operator and worker under one Windows account share a trust boundary. A process with arbitrary code execution as that user can access the local signing functions or alter the lab. Keep screen automation away from the operator terminal. A separate trusted approver and OS permissions are still needed for live use.

This beta refuses a remote target instead of forwarding the request. Each device has its own ledger. A two-worker race here does not demonstrate distributed locking, global revocation or cancellation on another computer. No operational access or transfer is authorized.
