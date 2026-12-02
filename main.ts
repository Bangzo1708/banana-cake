import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pound, One Perfect Banana Cake — a complete classic recipe using
// one pound (454 g) each of flour, butter, sugar, eggs and very ripe
// bananas. Written to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
const recipe = `Use 1 lb (454 g) each of plain flour, soft butter, caster sugar, eggs (about 9), and very ripe bananas, mashed. Heat the oven to 170°C and line a 9 in (23 cm) tin. Cream butter and sugar 4-5 minutes until pale, beat in eggs one at a time, then fold in flour and mashed bananas. Bake 60-70 minutes until golden; a skewer comes out clean and the top springs back. Cool 15 minutes in the tin. The crumb is moist, tender and buttery, the kitchen smells of warm banana, and every bite tastes of ripe banana.

Variations: add 1 cup dark chocolate chips; or swap half the sugar for brown sugar and add a pinch of cinnamon for a spiced, toffee-like loaf.

Tips: (1) Use black-flecked, soft bananas - under-ripe fruit makes a dry, bland cake. (2) Do not over-mix once flour is in, or the crumb turns tough; stop as soon as no flour shows. (3) Check at 55 minutes; tent with foil if the top browns too fast, so it rises evenly instead of sinking.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
