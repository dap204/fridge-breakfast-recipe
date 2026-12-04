import { mkdirSync, writeFileSync } from "node:fs";

// Fridge Raid Breakfast entry: one complete recipe, written to /output/entry.txt.
// The contest gate accepts UTF-8 text of 1 to 1000 characters.
const FRIDGE_RAID_RECIPE = `EXAM-WEEK POWER SCRAMBLE (10 minutes, ~29g protein)
Ingredients (1 serving): 3 eggs; 1 cup leftover cooked rice (150g); 1/2 cup frozen peas (75g); 30g grated cheese; 1 tsp soy sauce; 1 tsp oil; chili flakes (optional).
Steps: 1) Whisk eggs with soy sauce (1 min). 2) Heat oil in a pan on medium-high; fry rice 3 minutes until edges crisp. 3) Add peas, cook 1 minute. 4) Pour in eggs; stir slowly 2 minutes until just set. 5) Top with cheese, cover 1 minute to melt. 6) Chili flakes on top; eat straight from the pan.
Protein: eggs 18g + rice 4g + peas 4g + cheese 3g = ~29g. Cost: leftovers only. Dishes: one pan, one fork.
`;

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 1000;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(`entry text has ${chars} characters, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry text is only white space");
  }
}

function main(): void {
  checkGate(FRIDGE_RAID_RECIPE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, FRIDGE_RAID_RECIPE, "utf8");
}

main();
