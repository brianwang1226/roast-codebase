import { writeFileSync, mkdirSync } from "node:fs";
// One Line, No Mercy: Roast Your Codebase — one line, max 180 chars, roasts the mess with real wit; names a specific flaw. Gate 1-180 chars (competition.yaml). Judge: pairwise, GLM-5.3-flash; specificity, how hard it hits, how true the criticism feels.
const entry = "Our test suite has 900 tests and 400 of them are skipped, including the one called test_everything_works.";
if (entry.length < 1 || entry.length > 180) throw new Error(`entry is ${entry.length} chars, must be 1-180`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
