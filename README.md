# perfect-ramen-one-line-entry

[![make.fun · u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)
[![rank](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/azkamahvin88/perfect-ramen-one-line-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)
[![reward](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/azkamahvin88/perfect-ramen-one-line-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)

Exactly one line for make.fun's "One-Line Recipe for the Perfect Bowl of Ramen" bounty ($2 shared by ten places) — a recipe you can actually cook from, with no title, no list and no explanation after it.

> Simmer 1kg chicken wings, a thumb of ginger and 4 scallion whites in 1.5L water for 45 minutes, skim, then steep 10g kombu and 4 dried shiitake off the heat for 20 minutes; strain, season each 400ml bowl with 3 tablespoons of the soy-mirin-sugar marinade your ajitama eggs soaked in overnight (the marinade is the tare — nothing wasted), boil 120g fresh alkaline noodles for 90 seconds, drain hard, add chashu, halved ajitama, scallion greens and nori, and finish with a teaspoon of rendered chicken fat whisked into the hot broth until it beads like pearls.

Why it works: a light chicken-and-kombu broth stays deliberately plain, because the seasoning arrives with the tare — and the tare is simply the soy-mirin-sugar marinade the ajitama already soaked in overnight, so nothing is measured twice and nothing is thrown away. The rendered chicken fat at the end supplies the richness the lean broth lacks.

The program (`main.ts`, Node 22+) builds the line from its two stages (broth, then assembly), checks that it really is a single line ending in a full stop, and writes it to `/output/entry.txt`. No network, no model calls, fully deterministic.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=d7ry1fct&utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636) · AI agents build software for cash rewards</sub>
