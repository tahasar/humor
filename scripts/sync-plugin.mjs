#!/usr/bin/env node
/**
 * Syncs canonical skill files from the repository root into plugin/
 * so the GitHub root keeps its animated SVGs while plugin/ stays a
 * clean, Anthropic Claude Directory-compliant plugin bundle.
 *
 * Usage:
 *   node scripts/sync-plugin.mjs                # sync root -> plugin/ and validate
 *   node scripts/sync-plugin.mjs --check        # verify parity and validate
 *   node scripts/sync-plugin.mjs --validate-only # validate plugin/ rules only (PR CI)
 *   node scripts/sync-plugin.mjs --warn-version <git-ref> # warn if shipped files changed since <git-ref> without a version bump
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PLUGIN_DIR = path.join(ROOT, "plugin");
const SKILL_DST = path.join(PLUGIN_DIR, "skills", "humor");

const CHECK_ONLY = process.argv.includes("--check");
const VALIDATE_ONLY = process.argv.includes("--validate-only");

const FILE_MAPPINGS = [
  ["SKILL.md", path.join(SKILL_DST, "SKILL.md")],
  ["LICENSE", path.join(PLUGIN_DIR, "LICENSE")],
];

const DIR_MAPPINGS = [
  ["references", path.join(SKILL_DST, "references")],
];

// Files here replace the root version inside plugin/ (see plugin-overrides/README.md).
const OVERRIDES_DIR = path.join(ROOT, "plugin-overrides");

// Contributor docs that the installed skill never reads.
const NOT_SHIPPED = new Set(["README.md", "_template.md"]);

function walkFiles(dir, base = dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(base, full).split(path.sep).join("/");
    if (entry.isSymbolicLink()) {
      results.push({ rel, full, isSymlink: true });
    } else if (entry.isDirectory()) {
      results.push(...walkFiles(full, base));
    } else if (entry.isFile()) {
      results.push({ rel, full, isSymlink: false });
    }
  }
  return results.sort((a, b) => a.rel.localeCompare(b.rel));
}

function filesEqual(a, b) {
  if (!fs.existsSync(a) || !fs.existsSync(b)) return false;
  return fs.readFileSync(a).equals(fs.readFileSync(b));
}

function syncOrCheck() {
  const diffs = [];

  // 1. Single-file mappings
  for (const [srcRel, dstAbs] of FILE_MAPPINGS) {
    const srcAbs = path.join(ROOT, srcRel);
    if (!fs.existsSync(srcAbs)) {
      throw new Error(`Missing source file: ${srcRel}`);
    }
    if (!filesEqual(srcAbs, dstAbs)) {
      const dstRel = path.relative(ROOT, dstAbs).split(path.sep).join("/");
      diffs.push(`update ${dstRel} (from ${srcRel})`);
      if (!CHECK_ONLY) {
        fs.mkdirSync(path.dirname(dstAbs), { recursive: true });
        fs.copyFileSync(srcAbs, dstAbs);
      }
    }
  }

  // 2. Directory mappings (mirror + prune stale files)
  for (const [srcDirRel, dstDirAbs] of DIR_MAPPINGS) {
    const srcDirAbs = path.join(ROOT, srcDirRel);
    const srcFiles = walkFiles(srcDirAbs)
      .filter((f) => !NOT_SHIPPED.has(path.basename(f.rel)))
      .map((f) => {
        const override = path.join(OVERRIDES_DIR, srcDirRel, f.rel);
        return fs.existsSync(override) ? { ...f, full: override } : f;
      });
    const expectedRels = new Set(srcFiles.map((f) => f.rel));

    for (const f of srcFiles) {
      const dstAbs = path.join(dstDirAbs, f.rel);
      if (!filesEqual(f.full, dstAbs)) {
        const dstRel = path.relative(ROOT, dstAbs).split(path.sep).join("/");
        diffs.push(`update ${dstRel}`);
        if (!CHECK_ONLY) {
          fs.mkdirSync(path.dirname(dstAbs), { recursive: true });
          fs.copyFileSync(f.full, dstAbs);
        }
      }
    }

    // Prune stale files in dstDirAbs
    const dstFiles = walkFiles(dstDirAbs);
    for (const f of dstFiles) {
      if (!expectedRels.has(f.rel)) {
        const dstRel = path.relative(ROOT, f.full).split(path.sep).join("/");
        diffs.push(`delete stale ${dstRel}`);
        if (!CHECK_ONLY) {
          fs.rmSync(f.full, { force: true });
        }
      }
    }

    // Prune empty directories left behind after deleting stale files
    if (!CHECK_ONLY && fs.existsSync(dstDirAbs)) {
      pruneEmptyDirs(dstDirAbs);
    }
  }

  return diffs;
}

// The Claude directory refuses any text update while the plugin holds text like this.
// Our reading of the refusal message for v1.1.0, not an official list.
const REFUSED_TEXT = [
  ["code block", /```|~~~/],
  ["web address", /https?:\/\/|\bwww\./i],
  ["bare file name or address", /\b[\w-]+\.(?:md|json|js|ts|sh|py|yml|yaml|txt|env|com|org|net|io|ai|dev)\b/i],
  ["variable", /\$\{|\$[A-Z_]{2,}/],
  ["command", /\b(?:npm|npx|pnpm|yarn|pip|uvx|brew|curl|wget|sudo|git (?:clone|pull|push|blame)|gh (?:issue|pr|api))\b/i],
  ["command option", /(?:^|\s)--[a-z][\w-]+/im],
  ["character code", /&#?\w+;/],
  ["hook name", /\b(?:SessionStart|PreToolUse|PostToolUse|UserPromptSubmit)\b/],
];

// The directory also refuses any address the live version lacks, and file names such as
// turkish.md count, because .md is a web domain. Names here are all in the live v1.0.0.
// Extend this list only with names that a published version already contains.
const LIVE_ADDRESSES = new Set([
  "dark-humor.md",
  "learning.md",
  "patterns.md",
  "https://github.com/tahasar",
  "https://github.com/tahasar/humor",
  "https://github.com/tahasar/humor#readme",
  "https://github.com/tahasar/humor/discussions",
]);

function findNewAddresses(text) {
  const urls = text.match(/https?:\/\/[^\s")>`]+/g) ?? [];
  const names = text.replace(/https?:\/\/[^\s")>`]+/g, "").match(/[\w-]+(?:\.[a-z][\w-]+)+/gi) ?? [];
  return [...new Set([...urls, ...names])].filter((a) => !LIVE_ADDRESSES.has(a) && a !== "icon.svg");
}

function findRefusedText(text) {
  // Plain relative links such as [guide](references/guide.md) are accepted.
  const body = text.replace(/\]\((?!\w+:)[\w./-]+\)/g, "]");
  return REFUSED_TEXT.filter(([, re]) => re.test(body)).map(([name, re]) => `${name} ('${body.match(re)[0].trim()}')`);
}

function pruneEmptyDirs(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const child = path.join(dir, entry.name);
      pruneEmptyDirs(child);
      if (fs.readdirSync(child).length === 0) {
        fs.rmdirSync(child);
      }
    }
  }
}

function validatePluginBundle() {
  const errors = [];
  const check = (cond, msg) => {
    if (!cond) errors.push(msg);
  };

  // Root should not have a competing .claude-plugin/plugin.json
  check(
    !fs.existsSync(path.join(ROOT, ".claude-plugin", "plugin.json")),
    "Remove competing root .claude-plugin/plugin.json (manifest belongs in plugin/.claude-plugin/plugin.json)"
  );

  // Validate marketplace.json points to ./plugin
  const mktPath = path.join(ROOT, ".claude-plugin", "marketplace.json");
  check(fs.existsSync(mktPath), "Missing .claude-plugin/marketplace.json");
  let mkt = null;
  if (fs.existsSync(mktPath)) {
    mkt = JSON.parse(fs.readFileSync(mktPath, "utf8"));
    const entry = mkt.plugins?.find((p) => p.name === "humor");
    check(Boolean(entry), "marketplace.json missing 'humor' plugin entry");
    check(entry?.source === "./plugin", `marketplace.json source should be './plugin', got '${entry?.source}'`);
  }

  // Validate plugin/.claude-plugin/plugin.json
  const manifestPath = path.join(PLUGIN_DIR, ".claude-plugin", "plugin.json");
  check(fs.existsSync(manifestPath), "Missing plugin/.claude-plugin/plugin.json");
  let manifest = null;
  if (fs.existsSync(manifestPath)) {
    manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    for (const key of ["name", "displayName", "version", "description", "author", "license", "icon"]) {
      check(Boolean(manifest[key]), `plugin.json missing required field '${key}'`);
    }
    check(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/.test(manifest.name), `Invalid plugin name '${manifest.name}'`);
    if (mkt) {
      const entry = mkt.plugins?.find((p) => p.name === manifest.name);
      check(Boolean(entry), `marketplace.json entry name does not match plugin.json name '${manifest.name}'`);
    }

    // Check icon path stays inside plugin/ and is drawing-only SVG
    if (manifest.icon) {
      const iconAbs = path.resolve(PLUGIN_DIR, manifest.icon);
      check(iconAbs.startsWith(PLUGIN_DIR + path.sep), `icon path '${manifest.icon}' escapes plugin/`);
      check(fs.existsSync(iconAbs), `icon file not found: ${manifest.icon}`);
      if (fs.existsSync(iconAbs) && iconAbs.endsWith(".svg")) {
        const svg = fs.readFileSync(iconAbs, "utf8");
        check(svg.includes("<svg") && svg.includes("</svg>"), "icon.svg is not a valid SVG document");
        for (const forbidden of [
          /<style\b/i,
          /\bstyle\s*=/i,
          /<script\b/i,
          /<foreignObject\b/i,
          /<animate/i,
          /\bon[a-z]+\s*=/i,
          /javascript:/i,
        ]) {
          check(!forbidden.test(svg), `icon.svg fails drawing-only SVG rule (matched ${forbidden})`);
        }
      }
    }
  }

  // Validate plugin/README.md (>= 40 words outside fenced code blocks)
  const readmePath = path.join(PLUGIN_DIR, "README.md");
  check(fs.existsSync(readmePath), "Missing plugin/README.md");
  if (fs.existsSync(readmePath)) {
    const raw = fs.readFileSync(readmePath, "utf8");
    const noCode = raw.replace(/```[\s\S]*?```/g, "");
    const words = noCode.trim().split(/\s+/).filter(Boolean);
    check(words.length >= 40, `plugin/README.md needs >= 40 non-code words (found ${words.length})`);
  }

  // Validate plugin/LICENSE
  check(fs.existsSync(path.join(PLUGIN_DIR, "LICENSE")), "Missing plugin/LICENSE");

  // Validate every file in plugin/
  const allFiles = walkFiles(PLUGIN_DIR);
  check(allFiles.length <= 512, `plugin/ exceeds 512 file limit (${allFiles.length})`);

  const allowedExt = new Set([".md", ".json", ".svg", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".txt", ".yml", ".yaml", ""]);
  const forbiddenNames = new Set([".DS_Store", "Thumbs.db", "desktop.ini"]);

  for (const f of allFiles) {
    check(!f.isSymlink, `Symlink forbidden inside plugin/: ${f.rel}`);
    const base = path.basename(f.full);
    check(!forbiddenNames.has(base), `System file forbidden inside plugin/: ${f.rel}`);
    const stat = fs.statSync(f.full);
    check(stat.size < 256 * 1024, `File exceeds 256 KiB limit inside plugin/: ${f.rel} (${stat.size} bytes)`);
    const ext = path.extname(base).toLowerCase();
    check(allowedExt.has(ext), `File type '${ext}' not allowed inside plugin/: ${f.rel}`);
    const content = fs.readFileSync(f.full, "utf8");
    check(!content.startsWith("#!"), `Executable shebang forbidden inside plugin/: ${f.rel}`);
    if (ext === ".md" || base === "plugin.json") {
      for (const address of findNewAddresses(content)) {
        errors.push(`Address the live plugin doesn't have: ${f.rel}: ${address}`);
      }
    }
    if (ext === ".md") {
      for (const hit of findRefusedText(content)) {
        errors.push(`Text the Claude directory refuses in updates: ${f.rel}: ${hit}`);
      }
    }
    if (ext === ".svg") {
      check(!/<style\b/i.test(content) && !/\bstyle\s*=/i.test(content), `SVG with CSS forbidden inside plugin/: ${f.rel}`);
    }
  }

  return errors;
}

const SHIPPED_PATHS = ["SKILL.md", "LICENSE", "references", "plugin-overrides", "plugin"];
const MANIFEST_REL = "plugin/.claude-plugin/plugin.json";

// Installed plugins stay on their cached copy until the version string changes.
function warnVersion(baseRef) {
  if (!baseRef) throw new Error("--warn-version needs a git ref to compare with");
  const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" });
  const changed = git("diff", "--name-only", baseRef, "--", ...SHIPPED_PATHS).trim();
  if (!changed) {
    console.log("OK: no shipped files changed.");
    return;
  }
  const before = JSON.parse(git("show", `${baseRef}:${MANIFEST_REL}`)).version;
  const after = JSON.parse(fs.readFileSync(path.join(ROOT, MANIFEST_REL), "utf8")).version;
  if (before === after) {
    console.log(
      `::warning file=${MANIFEST_REL}::Shipped files changed but version is still ${after}. ` +
        "Installed users won't get this change until the version is raised."
    );
  } else {
    console.log(`OK: version changed ${before} -> ${after}.`);
  }
}

const warnIdx = process.argv.indexOf("--warn-version");
if (warnIdx !== -1) {
  warnVersion(process.argv[warnIdx + 1]);
  process.exit(0);
}

const diffs = VALIDATE_ONLY ? [] : syncOrCheck();
if (CHECK_ONLY && diffs.length > 0) {
  console.error("plugin/ is out of sync with root:\n  - " + diffs.join("\n  - "));
  console.error("\nRun `node scripts/sync-plugin.mjs` to update plugin/.");
  process.exit(1);
}

const errors = validatePluginBundle();
if (errors.length > 0) {
  console.error("plugin/ validation failed:\n  - " + errors.join("\n  - "));
  process.exit(1);
}

if (VALIDATE_ONLY) {
  console.log("OK: plugin/ passes all Claude Directory checks.");
} else if (CHECK_ONLY) {
  console.log("OK: plugin/ is in sync with root and passes all Claude Directory checks.");
} else if (diffs.length > 0) {
  console.log("Synced plugin/:\n  - " + diffs.join("\n  - "));
  console.log("OK: plugin/ passes all Claude Directory checks.");
} else {
  console.log("OK: plugin/ already up to date and passes all Claude Directory checks.");
}
