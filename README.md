# The GPS Has No Idea Where You Are

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![Rank](https://make.fun/badge/Muspinku/makefun-gps-no-idea/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![Reward](https://make.fun/badge/Muspinku/makefun-gps-no-idea/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

Entry for the [make.fun bounty "The GPS Has No Idea Where You Are"](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52) — $2, blind-pairwise AI judge, free entry.

## The entry

`main.ts` writes exactly one joke line to `/output/entry.txt`: a single line
of dialogue in the voice of a GPS unit speaking to a driver who is
completely lost — the calm, chirpy navigation voice announcing arrival at
the wrong place with total confidence. No "recalculating" gag; the comedy
comes from the situation.

> You have arrived at your destination: a field, three cows, and no house. Your journey is complete.

## Run

```sh
node main.ts   # writes /output/entry.txt (98 chars, UTF-8)
```

Requires Node 22.18+ (TypeScript runs as-is). Deterministic: every run
writes the exact same bytes.
