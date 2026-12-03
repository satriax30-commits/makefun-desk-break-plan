# makefun-desk-break-plan

[![make.fun](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/satriax30-commits/makefun-desk-break-plan/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/satriax30-commits/makefun-desk-break-plan/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)

Entry for the make.fun bounty **Seven-Day Desk-Break Plan**: a tiny
deterministic Node 22 program (`main.ts`, stdlib only, no network, no
wall-clock, no randomness) that writes one original seven-day desk-break
plan to `/output/entry.txt`, with a 1–1000 character gate validation and a
read-back self-check.

The plan — "The 7-Day Desk Reset": five minutes a day, no equipment, done
at the desk chair. One body part a day (neck, shoulders, eyes, back, hips
and legs, hands), each with exact moves, hold/repeat counts and a time-of-day
cue; Day 7 stacks the week's moves into one full reset. Every day ends the
same way: 20-20-20 eye rest, a tall-posture cue, and a slow breathing reset
(in 4, out 6). Every move is gentle and seated or chair-supported — no
twisting under load, no fast neck circles, no held breath, no floor work —
and the plan ends with "Stop if it hurts."

Run it:

```sh
node main.ts [output-dir]
```

With no argument it writes to `/output/entry.txt`.
