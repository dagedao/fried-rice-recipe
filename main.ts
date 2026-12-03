// Golden Yolk Fried Rice — entry for make.fun's
// "The Seriously Upgraded Fried Rice Recipe" bounty.
// Writes the recipe to entry.txt and exits immediately.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `GOLDEN YOLK FRIED RICE: yolk-coated grains seared in a smoking wok.

3 cups chilled day-old jasmine rice. Sauce: 1 tbsp soy, 1 tbsp oyster sauce, 1 tsp Shaoxing wine, 1 tsp sesame oil, 1/2 tsp sugar, pinch white pepper. 2 eggs, yolks and whites separated. 150 g diced char siu, 1/2 cup peas, 2 spring onions, 3 garlic cloves, 1 tsp ginger.

1. Toss cold rice with yolks till gold. 2. Wok, highest heat, 1 tbsp oil till smoking; fry whites 30 seconds into ribbons, remove. 3. More oil; garlic, ginger 20 seconds; pork 2 minutes till browned. 4. Rice in; press flat, leave 1 minute to char. 5. Sauce around the wok's edge, not on the rice — it sizzles, caramelises. 6. Peas, egg ribbons, spring onions; toss 1 minute.

Variations: prawns for pork (90 seconds, step 3); kimchi (1/2 cup) for peas, plus a fried egg.

Tips: day-old rice only — fresh rice steams and clumps. The wok must smoke first — that heat is the flavour. Sauce around the edge, never pooled on top, keeps grains separate and dry.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// The competition gate requires entry.txt to be 1–1000 characters.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe is ${RECIPE.length} characters; the gate allows 1–1000.`);
}
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
