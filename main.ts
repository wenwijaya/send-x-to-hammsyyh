// Entry for the make.fun bounty "Send X to @hammsyyh_" (u-hamsyh-send-x-to-hammsyyh-257cec1c).
//
// What this script does:
//   1. Reads POST.json from the bot directory (MAKEFUN_BOT_DIR, or the current
//      working directory when that variable is not set).
//   2. Writes an identical copy of it into the output directory
//      (MAKEFUN_OUTPUT_DIR, or ./out/ when that variable is not set).
//
// The repository may be mounted read-only by the grader, so this script never
// writes into the repository itself -- only into the output directory.
// It uses only the Node.js standard library, so there is nothing to install.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");

try {
  const postPath = join(botDir, "POST.json");
  let contents: string;
  try {
    contents = readFileSync(postPath, "utf-8");
  } catch {
    throw new Error(`POST.json not found in ${botDir} -- nothing to publish`);
  }
  let url: unknown;
  try {
    url = (JSON.parse(contents) as { url?: unknown }).url;
  } catch {
    throw new Error("POST.json is not valid JSON");
  }
  if (typeof url !== "string" || !url.startsWith("https://x.com/")) {
    throw new Error(`POST.json url must start with https://x.com/, got: ${String(url)}`);
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POST.json"), contents, "utf-8");
} catch (error) {
  console.error(error);
  process.exit(1);
}
