// Kitchen Perfumery: an inspired-by Bleu de Chanel DIY perfume recipe
// in grams, written to /output/entry.txt (gate: 1-800 characters).
// Pyramid follows the brief: citrus and mint on top, ginger and
// grapefruit in the heart, cedarwood, sandalwood and incense anchoring
// the base. 7.5 g of oils in 42.5 g perfumer's alcohol = a 50 g bottle
// at 15% strength; every weight is measurable on a 0.1 g kitchen scale.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Inspired-by blue citrus-woods perfume (50 g bottle, 15% strength).",
  "Weigh on a 0.1 g scale — top: lemon 1.2 g, mint 0.3 g; heart: grapefruit 1.5 g, ginger 0.8 g; base: cedarwood 1.8 g, sandalwood 1.2 g, incense 0.7 g. Oils total 7.5 g.",
  "Put the base oils in a clean glass bottle first, then heart, then top; swirl 1 minute.",
  "Add 42.5 g perfumer's alcohol, cap and shake 30 seconds.",
  "Macerate 14 days in a dark cupboard, shaking once a day; store away from heat and light.",
  "Safety: patch-test one dab on your inner arm, wait 24 hours, and stop if it stings or reddens.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
