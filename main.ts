// The pillow sends one midnight text and goes back to sleep.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "You drool, you snore, you flip me for the cold side — and somehow I'm still the one who gets punched into shape.";

const limit = 140;
if (text.length > limit) {
  throw new Error(`text is ${text.length} characters, beyond the ${limit} allowed`);
}
if (!text.endsWith(".")) {
  throw new Error("the pillow insists on a final period");
}

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), text + "\n", "utf8");

console.log(`midnight text sent: ${text.length} characters`);
