# Tutorial Duty — The Hundred-Play Pitch Jam

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/dwi085/makefun-hundred-play-pitch-jam-20261206/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/dwi085/makefun-hundred-play-pitch-jam-20261206/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

A four-line original game pitch for [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) ($2, top 10, free entry).

`main.ts` (Node 22+) writes the pitch as plain text to `/output/entry.txt` — exactly 4 lines (Name / Hook / Core loop / Why replay), within 120 words and 800 characters. Deterministic: two runs produce byte-identical output. No network, no randomness.

Run it:

```sh
node main.ts
cat /output/entry.txt
```

## The pitch

**Name: Tutorial Duty** — you are the goblin who writes the tutorial, and tonight's hero is a speedrunner who skips every single prompt. In the first 30 seconds the hero sprints past your signs, falls into the first pit, and you frantically drag new signs, platforms, and warnings into their path before they die again. Every run the hero is a different archetype — button-masher, pacifist, completionist, speedrunner, tourist — each with its own habits and failure modes, so the same level needs a completely different tutorial, and your score is how few signs it took.

## License

MIT — see [LICENSE](LICENSE).
