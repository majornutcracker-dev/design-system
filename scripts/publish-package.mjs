#!/usr/bin/env node

import { execFileSync, execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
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
    `[dry-run] would run: npm publish --access public (in ${packageDir})`,
  );
} else {
  run("npm", ["publish", "--access", "public"], cwd);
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
