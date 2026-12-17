/**
 * Automated sign-off for /dev/toolbox-type-design (53 slugs, matter pilots, demos).
 * Run: npm run validate:toolbox-type-design
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { runToolboxTypeDesignAutomatedValidation } from "../src/features/toolbox/nebula/toolboxTypeDesignAutomatedValidation.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const jsonOut =
  process.argv.find((a) => a.startsWith("--json="))?.slice("--json=".length) ??
  join(ROOT, ".cursor", "toolbox-type-design-validation.json");

const report = runToolboxTypeDesignAutomatedValidation();

mkdirSync(dirname(jsonOut), { recursive: true });
writeFileSync(jsonOut, `${JSON.stringify(report, null, 2)}\n`, "utf8");

console.log(
  `toolbox-type-design: ${report.passed}/${report.total} passed` +
    ` (matter camera=${report.matterTuning.cameraDistanceFactor}, motion=${report.matterTuning.motionFactor})`,
);
console.log(`report: ${jsonOut}`);

if (!report.ok) {
  for (const row of report.rows.filter((r) => !r.ok)) {
    console.error(`[FAIL] ${row.slug}: ${row.errors.join("; ")}`);
  }
  process.exit(1);
}

console.log("toolbox-type-design: OK (automated validation)");