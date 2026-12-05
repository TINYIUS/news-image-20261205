# The World in One Picture — 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/TINYIUS/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/TINYIUS/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Entry for the [make.fun](https://make.fun/bounty/news-image-20261205) bounty **"Sum up 5 December's world news in one image"** ($100 in USDC, shared by the 50 best-ranked entries).

The program writes one image to `/output/entry.png`: a newspaper front page summing up Saturday 5 December 2026 — the leaflet plane over Havana, the Sarov blast, the Papua riots, Kim Jong Un's China visit, the Fort Hood execution ruling, and India's interest-rate rise, plus an "Also today" strip (Epstein-files bill, record El Niño, Gaza floods).

## How it works

`main.ts` (Node 22, standard library only) copies the `entry.png` beside it to the output directory and reports whether the picture is within the gate limits (at most 1 MiB, at most 1024×1024 px). It uses no network and its output is byte-identical on every run.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entry program
- `entry.png` — the newspaper front page (1024×1024, 956,617 bytes)
- `LICENSE` — MIT
