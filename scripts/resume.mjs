// Prints /resume to public/resume.pdf with an installed Chrome or Edge.
// Start the site first (npm run dev), then: npm run resume
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const url = process.argv[2] ?? "http://localhost:3000/resume";
const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));

if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH to the browser's location.");
  process.exit(1);
}
const { status } = spawnSync(
  browser,
  ["--headless=new", "--no-pdf-header-footer", `--print-to-pdf=${resolve("public/resume.pdf")}`, url],
  { stdio: "inherit" },
);
process.exit(status ?? 1);
