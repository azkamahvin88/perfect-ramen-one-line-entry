import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The whole trick of this bowl: the ajitama marinade does double duty as
// the tare, so the seasoning is already balanced before the broth exists.
const BROTH_STAGE =
  "Simmer 1kg chicken wings, a thumb of ginger and 4 scallion whites in 1.5L water for 45 minutes, skim, then steep 10g kombu and 4 dried shiitake off the heat for 20 minutes";

const ASSEMBLY_STAGE =
  "strain, season each 400ml bowl with 3 tablespoons of the soy-mirin-sugar marinade your ajitama eggs soaked in overnight (the marinade is the tare — nothing wasted), boil 120g fresh alkaline noodles for 90 seconds, drain hard, add chashu, halved ajitama, scallion greens and nori, and finish with a teaspoon of rendered chicken fat whisked into the hot broth until it beads like pearls";

const OUTPUT_PATH = "/output/entry.txt";

function buildEntry(): string {
  return `${BROTH_STAGE}; ${ASSEMBLY_STAGE}.`;
}

function assertSingleLine(entry: string): void {
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (!entry.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
  if (!entry.includes("the marinade is the tare")) {
    throw new Error("entry lost its central idea");
  }
}

function publish(entry: string): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${entry}\n`, "utf8");
  console.log(entry);
}

const entry = buildEntry();
assertSingleLine(entry);
publish(entry);
