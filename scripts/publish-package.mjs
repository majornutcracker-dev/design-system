#!/usr/bin/env node

import { execFileSync, execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const packageDir = process.argv[2];

if (!packageDir) {
  console.error("Usage: node scripts/publish-package.mjs <package-dir>");
  process.exit(1);
}

const dryRun = process.env.DRY_RUN === "1" || process.env.DRY_RUN === "true";
const createRelease =
  process.env.CREATE_GITHUB_RELEASE === "1" ||
  process.env.CREATE_GITHUB_RELEASE === "true";

const pkgPath = join(root, packageDir, "package.json");
if (!existsSync(pkgPath)) {
  console.error(`Missing package.json: ${pkgPath}`);
  process.exit(1);
}

const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
const { name, version, private: isPrivate } = pkg;

if (isPrivate) {
  console.error(`Refusing to publish private package: ${name}`);
  process.exit(1);
}

if (!existsSync(join(root, packageDir, "dist"))) {
  console.error(`Missing ${packageDir}/dist. Run yarn build first.`);
  process.exit(1);
}

// Consistency gate — see docs/versioning.md
const local = workspaceVersions();
const workspaceDeps = Object.entries(pkg.dependencies || {}).filter(([dep]) =>
  local.has(dep),
);
const problems = [];

const constant = versionConstant(packageDir);
if (constant !== null && constant !== version) {
  problems.push(
    `${packageDir}/src/version.ts exports VERSION "${constant}" but package.json says "${version}".`,
  );
}

const outward = outwardDocLinks(packageDir, pkg.files || []);
if (outward.length > 0) {
  problems.push(
    `${outward.join(", ")} link outside the package with "](../". Published docs ship without their siblings: use absolute https URLs for anything beyond this folder.`,
  );
}

for (const [dep, range] of workspaceDeps) {
  if (range !== local.get(dep)) {
    problems.push(
      `${name} pins ${dep}@"${range}" but the workspace has ${local.get(dep)}. The pin must equal the local version.`,
    );
  }
}

if (problems.length > 0) {
  console.error(`Refusing to publish ${name}@${version}:`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

for (const [dep, range] of workspaceDeps) {
  if (npmVersionExists(dep, range)) continue;
  const message = `${dep}@${range} is not on npm yet. Publish it before ${name} (see docs/publishing.md).`;
  if (dryRun) {
    console.warn(`[dry-run] ${message}`);
  } else {
    console.error(message);
    process.exit(1);
  }
}

function workspaceVersions() {
  const packagesDir = join(root, "packages");
  const versions = new Map();
  for (const entry of readdirSync(packagesDir)) {
    const manifest = join(packagesDir, entry, "package.json");
    if (!existsSync(manifest)) continue;
    const wp = JSON.parse(readFileSync(manifest, "utf8"));
    versions.set(wp.name, wp.version);
  }
  return versions;
}

function versionConstant(dir) {
  const file = join(root, dir, "src", "version.ts");
  if (!existsSync(file)) return null;
  const match = readFileSync(file, "utf8").match(
    /export const VERSION = "([^"]+)"/,
  );
  return match ? match[1] : null;
}

function outwardDocLinks(dir, shipped) {
  const findings = [];
  for (const doc of shipped.filter((f) => f.endsWith(".md"))) {
    const file = join(root, dir, doc);
    if (!existsSync(file)) continue;
    readFileSync(file, "utf8")
      .split("\n")
      .forEach((line, index) => {
        if (line.includes("](../")) findings.push(`${doc}:${index + 1}`);
      });
  }
  return findings;
}

function npmVersionExists(packageName, wanted) {
  try {
    const out = execSync(`npm view ${packageName}@${wanted} version`, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return out.length > 0;
  } catch {
    return false;
  }
}

function npmViewVersion(packageName) {
  try {
    return execSync(`npm view ${packageName} version`, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

function run(command, args, cwd) {
  console.log(`$ ${command} ${args.join(" ")}`);
  execFileSync(command, args, {
    cwd,
    stdio: "inherit",
    env: process.env,
  });
}

function releaseExists(tag) {
  try {
    execFileSync("gh", ["release", "view", tag], {
      stdio: "ignore",
      env: process.env,
    });
    return true;
  } catch {
    return false;
  }
}

const remote = npmViewVersion(name);
if (remote === version) {
  console.log(`Skip ${name}@${version} (already on npm)`);
  process.exit(0);
}

if (remote) {
  console.log(`Publish ${name}: npm has ${remote}, repo has ${version}`);
} else {
  console.log(`Publish ${name}@${version} (not on npm yet)`);
}

const cwd = join(root, packageDir);
if (dryRun) {
  console.log(
    `[dry-run] would run: npm publish --access public --provenance (in ${packageDir})`,
  );
} else {
  // Authenticates through npm trusted publishing (OIDC) in release.yml: no token.
  run("npm", ["publish", "--access", "public", "--provenance"], cwd);
}

if (createRelease) {
  const tag = `${name}@${version}`;
  if (releaseExists(tag)) {
    console.log(`GitHub release already exists: ${tag}`);
  } else if (dryRun) {
    console.log(`[dry-run] would create release: ${tag}`);
  } else {
    run(
      "gh",
      [
        "release",
        "create",
        tag,
        "--title",
        tag,
        "--notes",
        `See \`${packageDir}/CHANGELOG.md\` in the repository.`,
        "--target",
        process.env.GITHUB_SHA || "HEAD",
      ],
      root,
    );
  }
}

console.log(`${dryRun ? "Would publish" : "Published"}: ${name}@${version}`);
