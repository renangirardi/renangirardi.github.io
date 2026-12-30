// The first CI job of a pull request: fails on a branch name or a commit message
// outside the rules. It needs no install: Node reads the TypeScript itself.
// BRANCH, BASE_SHA and HEAD_SHA come from the environment, never from a command
// line, because whoever opens a pull request chooses the branch name.
import { execFileSync } from "node:child_process";
import process from "node:process";
import { findRefusedNames } from "../src/app/core/utils/find-refused-names/find-refused-names.ts";

const { BRANCH, BASE_SHA, HEAD_SHA } = process.env;
const isSha = (value) => /^[0-9a-f]{40}$/.test(value ?? "");
if (!BRANCH || !isSha(BASE_SHA) || !isSha(HEAD_SHA)) {
  console.error("Names: set BRANCH, and BASE_SHA and HEAD_SHA as full SHAs.");
  process.exit(1);
}

// What the pull request adds to its base, merge commits left out.
const log = execFileSync(
  "git",
  ["log", "--no-merges", "-z", "--format=%B", `${BASE_SHA}..${HEAD_SHA}`, "--"],
  { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 },
);
const messages = log === "" ? [] : log.replace(/\0$/, "").split("\0");

const refused = findRefusedNames(BRANCH, messages);
if (refused.length > 0) {
  console.error(`Names refused:\n${refused.join("\n")}`);
  process.exit(1);
}
console.log(`Names accepted: ${BRANCH}, ${messages.length} commit message(s).`);
