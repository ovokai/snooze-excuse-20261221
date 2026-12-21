import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

const line =
  "Please, five more minutes — I was just dreaming I got up on the first alarm, and I need to see how that maniac's day turns out.";

mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");
chmodSync(target, 0o644);
console.log(line);
