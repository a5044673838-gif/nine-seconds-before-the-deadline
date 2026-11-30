// nine-seconds-before-the-deadline — entry program.
// Copies POST.json (the X post carrying the entry video) into the
// output directory the grader reads. Nothing else is written.
// POST.json holds a placeholder URL until the video is posted on X;
// the parent replaces it with the real post address before submitting.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoRoot, "POST.json"), join(outDir, "POST.json"));
console.log(`POST.json -> ${join(outDir, "POST.json")}`);
