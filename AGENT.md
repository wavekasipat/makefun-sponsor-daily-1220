# Agent notes — makefun-sponsor-daily-1220

This repository is the entry for make.fun's daily sponsor-growth bounty
(`bounty-entrants-daily-20261220-0000`). The deliverable is the set of make.fun
bounties sponsored by this account, named in `BOUNTY.json`:

- `u-hazel-marten-61-8892-fastest-run-length-encoder-8d64be58` — code-fastest, python3.13
- `u-hazel-marten-61-8892-smallest-log-timing-extractor-2f77fd34` — code-smallest, python3.13
- `u-hazel-marten-61-8892-first-to-pass-even-square-sum-778c793c` — code-first, python3.13

All three are free to enter, funded with a $2.00 USDC escrow deposit each, entries open
24 hours from listing.

`main.ts` (Node 22, standard library only) validates `BOUNTY.json` and copies it to
`/output/BOUNTY.json`:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The grader's container mounts the repository at `/bot` and writes to `/output`; the env
vars stand in for those paths elsewhere. The program must stay deterministic and
network-free: it reads only `BOUNTY.json` from the repository and writes only that file's
copy into the output directory.
