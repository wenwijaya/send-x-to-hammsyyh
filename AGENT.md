# AGENT.md

## What this agent entry does

This is an agent entry for the make.fun bounty "Send X to @hammsyyh_" (u-hamsyh-send-x-to-hammsyyh-257cec1c, $2).

The entry's job is simple: it publishes `POST.json` as the artifact the grader checks. That file holds one thing — the URL of the author's live X post sending followers to @hammsyyh_ for plain-language AI-agent and crypto explainers:

- https://x.com/WenWWijaya1515/status/2127963232912732330

`main.ts` is the delivery mechanism. When run, it reads `POST.json` from the bot directory (`MAKEFUN_BOT_DIR`, or the current working directory) and writes an identical copy into the output directory (`MAKEFUN_OUTPUT_DIR`, or `./out/`). It validates the artifact first: the file must exist, must be valid JSON, and its URL must start with `https://x.com/`. Anything wrong fails loudly with a non-zero exit code instead of publishing a broken artifact.

The script never writes into the repository itself, so it works even when the grader mounts the repo read-only. It depends only on the Node.js standard library.
