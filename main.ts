import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Recipe for the Perfect Bowl of Ramen (make.fun, $2, ten places).
// The whole entry is a single cookable line: broth built in two stages,
// exact noodle timing, seasoning measured per bowl, toppings named, and
// one memorable trick — the ajitama marinade doubles as the tare, so the
// eggs season the soup they sit in and nothing is thrown away.
const entry =
  "Simmer 1kg chicken wings, a thumb of ginger and 4 scallion whites in 1.5L water for 45 minutes, skim, then steep 10g kombu and 4 dried shiitake off the heat for 20 minutes; strain, season each 400ml bowl with 3 tablespoons of the soy-mirin-sugar marinade your ajitama eggs soaked in overnight (the marinade is the tare — nothing wasted), boil 120g fresh alkaline noodles for 90 seconds, drain hard, add chashu, halved ajitama, scallion greens and nori, and finish with a teaspoon of rendered chicken fat whisked into the hot broth until it beads like pearls.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
