// The Guildhall check of markdown sizes, at the version the project records.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import process from "node:process";

const { cliVersion } = JSON.parse(readFileSync(".guildhall-lock.json", "utf8"));
// The value goes into a command line, so only a version number is accepted.
if (!/^\d+\.\d+\.\d+$/.test(cliVersion)) {
  console.error(`.guildhall-lock.json: unexpected cliVersion "${cliVersion}".`);
  process.exit(1);
}

// Through a shell because `npx` is a `.cmd` file on Windows.
const { status } = spawnSync(
  `npx --yes github:renangirardi/guildhall#v${cliVersion} check .`,
  { shell: true, stdio: "inherit" },
);
process.exit(status ?? 1);
