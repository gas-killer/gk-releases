#!/usr/bin/env node
// `npx gas-killer <args>`: the one-line install (install-gk.sh in gas-killer/gk-releases) on first use, then `gk`.
const { spawnSync } = require("child_process");
const { existsSync } = require("fs");
const path = require("path");
const os = require("os");

const home = process.env.GK_HOME || path.join(os.homedir(), ".gk");
const gk = path.join(home, "bin", "gk");
// Straight from this repo's main (pull requests only), not gaskiller.xyz/bash: that redirect is
// served by the website, so it would put the site's deploys in charge of what this runs.
const installer = process.env.GK_INSTALLER_URL ||
  "https://raw.githubusercontent.com/gas-killer/gk-releases/main/install-gk.sh";

// Download, then run: `curl | sh` would run an empty script when the download fails.
// The URL is an argument, not part of the command string.
const INSTALL = 't="$(mktemp)"; trap \'rm -f "$t"\' EXIT; curl -fsSL "$1" -o "$t" && sh "$t"';

function fail(message) {
  console.error(`gas-killer: ${message}`);
  process.exit(1);
}

if (!existsSync(gk)) {
  const r = spawnSync("sh", ["-c", INSTALL, "sh", installer], { stdio: "inherit" });
  if (r.error) fail(`could not run the installer: ${r.error.message}`);
  if (r.status !== 0) fail(`installing from ${installer} failed (exit ${r.status ?? r.signal})`);
  if (!existsSync(gk)) fail(`the installer finished but ${gk} is missing`);
}
const run = spawnSync(gk, process.argv.slice(2), { stdio: "inherit" });
if (run.error) fail(`could not run ${gk}: ${run.error.message}`);
process.exit(run.status ?? 1);
