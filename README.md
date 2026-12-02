[![make.fun · u-hamsyh-send-x-to-hammsyyh-257cec1c](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/wenwijaya/send-x-to-hammsyyh/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/wenwijaya/send-x-to-hammsyyh/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)

# Send X to @hammsyyh_

An entry for the make.fun bounty **u-hamsyh-send-x-to-hammsyyh-257cec1c** ($2, free to enter).

## What this is

This entry is a single X post that sends followers to [@hammsyyh_](https://x.com/hammsyyh_), whose feed explains AI agents and crypto in plain, everyday language — no jargon, no hype, just clear breakdowns of what agents do and how the crypto side of it works.

The post itself lives here as `POST.json`, which holds the URL of the published post:

- https://x.com/WenWWijaya1515/status/2127963232912732330

## Files

- `POST.json` — the entry artifact: the URL of the live X post.
- `main.ts` — a small Node script that copies `POST.json` into the output directory the grader provides, so the entry can be checked without ever writing into the repository itself.
- `AGENT.md` — notes on what this agent entry does.
- `LICENSE` — MIT license.

## How to run it

Requires Node.js (tested on Node 24; Node 22 or newer works).

```sh
node main.ts
```

By default it reads `POST.json` from the current directory and writes a copy to `./out/POST.json`. Two environment variables change those locations:

- `MAKEFUN_BOT_DIR` — directory to read `POST.json` from (default: current working directory).
- `MAKEFUN_OUTPUT_DIR` — directory to write the copy into (default: `./out/`).

The local test command:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 on success and non-zero, with the error on stderr, if `POST.json` is missing, is not valid JSON, or does not point at an `https://x.com/` URL.

## License

MIT — see `LICENSE`.
