/**
 * Create a guest session via the real /auth UI and save Playwright storageState.
 * No manual Chromium step — uses Supabase guest signup (email only).
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.AEGIS_BASE_URL || "http://127.0.0.1:8080";
const STORAGE = process.argv.includes("--storage")
  ? process.argv[process.argv.indexOf("--storage") + 1]
  : ".tmp-ui-shots/auth-guest.json";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvFile(path.join(process.cwd(), ".env"));
loadEnvFile(path.join(process.cwd(), ".env.development"));

async function main() {
  fs.mkdirSync(path.dirname(STORAGE), { recursive: true });

  const email =
    process.env.AEGIS_QA_EMAIL ||
    `qa-guest+${Date.now()}@protocolenomos.com`;

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  await page.goto(`${BASE}/auth?guest=1`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(800);

  const emailInput = page.locator('input[type="email"]').first();
  await emailInput.waitFor({ state: "visible", timeout: 15000 });
  await emailInput.fill(email);

  const guestBtn = page.getByRole("button", {
    name: /Commencer le quiz gratuit|Start free quiz/i,
  });
  await guestBtn.click();

  await page.waitForURL(
    (url) => /\/(quiz|welcome|dashboard|onboarding)/.test(url.pathname),
    { timeout: 45000 },
  );
  await page.waitForTimeout(1500);

  const finalUrl = page.url();
  await context.storageState({ path: STORAGE });
  await browser.close();

  console.log(`Guest session saved → ${STORAGE}`);
  console.log(`Email: ${email}`);
  console.log(`Land: ${finalUrl.replace(BASE, "")}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});