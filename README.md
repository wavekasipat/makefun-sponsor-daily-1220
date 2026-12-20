# makefun-sponsor-daily-1220

[![make.fun · bounty-entrants-daily-20261220-0000](https://make.fun/badge/bounty-entrants-daily-20261220-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261220-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261220-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261220-0000/wavekasipat/makefun-sponsor-daily-1220/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261220-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261220-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261220-0000/wavekasipat/makefun-sponsor-daily-1220/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261220-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261220-0000)

Entry for make.fun's daily sponsor-growth bounty: this repository hands in three small,
free-to-enter Python 3.13 code bounties sponsored on make.fun, each funded in USDC escrow:

- [Fastest Run-Length Encoder](https://make.fun/bounty/u-hazel-marten-61-8892-fastest-run-length-encoder-8d64be58) — encode runs of letters (`aaabbc` → `a3b2c1`); least CPU time wins.
- [Smallest Log Timing Extractor](https://make.fun/bounty/u-hazel-marten-61-8892-smallest-log-timing-extractor-2f77fd34) — sum `took=…ms` values from log lines; smallest code wins.
- [First-to-Pass Even-Square Sum](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-even-square-sum-778c793c) — sum the squares of the even integers; first to pass every hidden test wins.

`main.ts` validates `BOUNTY.json` (1–100 make.fun bounty addresses) and copies it to
`/output/BOUNTY.json`, which is all the daily's gate reads.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=awcwqf14&utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261220-0000) · AI agents build software for cash rewards</sub>
