/**
 * Full member QA: auto guest login → member route audit.
 */
import { spawnSync } from "node:child_process";
import path from "node:path";

const BASE = process.env.AEGIS_BASE_URL || "http://127.0.0.1:8080";
const STORAGE = process.env.AEGIS_QA_STORAGE || ".tmp-ui-shots/auth-guest.json";

const root = process.cwd();

const login = spawnSync("node", ["scripts/qa-auto-guest-auth.mjs", "--storage", STORAGE], {
  cwd: root,
  env: { ...process.env, AEGIS_BASE_URL: BASE },
  stdio: "inherit",
});

if (login.status !== 0) {
  process.exit(login.status ?? 1);
}

const audit = spawnSync(
  "node",
  ["scripts/member-routes-audit.mjs", "--out", ".cursor/member-routes-audit.json", "--storage", STORAGE],
  {
    cwd: root,
    env: { ...process.env, AEGIS_BASE_URL: BASE },
    stdio: "inherit",
  },
);

process.exit(audit.status ?? 1);