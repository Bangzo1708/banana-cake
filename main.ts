// One Pound, One Perfect Banana Cake — round 2 entry.
// Writes the recipe text to <OUTPUT_DIR>/entry.txt (default /output).
// Deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `ONE POUND, ONE PERFECT BANANA CAKE — CARAMELISED BANANAS

Heat the oven to 170C (325F). Butter and line a 23cm loaf tin. Fry 1 lb (454g) very ripe sliced bananas in 2 tbsp butter and 2 tbsp sugar, 3 minutes, until golden and syrupy. Mash half; keep half sliced.

Cream 1 lb (454g) soft butter with 1 lb (454g) sugar for 5 minutes until pale. Beat in 1 lb (454g) eggs (about 8), one at a time. Fold in 1 lb (454g) self-raising flour, 1 tsp baking powder and the mashed bananas, then spoon the slices in last.

Bake 60-70 minutes until deep amber and a skewer comes out clean. Cool 15 minutes in the tin. Every bite is sticky-sweet banana, buttery and warm.

VARIATIONS: Stir in 100g toasted pecans for crunch. Add 1 tsp cinnamon and a pinch of nutmeg for a spiced crumb.

TIPS: (1) Fry the bananas first — heat turns their starch to sugar, so the flavour comes through. (2) Fold, never beat, the flour in: a gentle hand keeps the crumb moist. (3) Tent the top with foil if it browns too fast.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Gate check: the entry must be UTF-8 text of 1 to 1000 characters.
const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`entry is ${charCount} characters, outside the 1-1000 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
