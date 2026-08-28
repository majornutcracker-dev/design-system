# Publishing

Packages are published from **GitHub Actions** only, via **manual** workflows. Nothing publishes on push or PR.

## CI (automatic)

Workflow **CI** runs on every push and pull request targeting `main` (**macOS**):

1. Packages — format, lint, typecheck, `yarn build`
2. Examples (always last) — Next.js `example-react` build, then Expo prebuild + Android `assembleDebug` + iOS simulator build (Gradle / CocoaPods / DerivedData caches)

## Publish (manual)

**Publishing always runs from `main`.** Work is merged through approved pull requests first (see [branching.md](./branching.md)); a release is then cut from the resulting `main` commit, so what reaches npm is always reviewed, CI-verified code.

The **Run workflow** dropdown in the Actions UI lets you pick any branch. A real publish from anything other than `main` is rejected by the workflow. Dry runs are allowed from any branch, so you can rehearse a release branch — including the version-consistency checks in `scripts/publish-package.mjs` — before merging it.

Three workflows — one per package. Run them from Actions → select workflow → **Run workflow**:

| Workflow                 | Package                                       |
| ------------------------ | --------------------------------------------- |
| **Publish core**         | `@majornutcracker/design-system-core`         |
| **Publish react**        | `@majornutcracker/design-system-react`        |
| **Publish react-native** | `@majornutcracker/design-system-react-native` |

Each run:

1. Installs and builds all packages
2. Publishes **only** that package if its `package.json` version is not already on npm
3. Creates a GitHub Release tagged `{packageName}@{version}` (skipped on dry run)

Use the **dry_run** input to log what would happen without publishing.

### Recommended order

When releasing a `core` bump (adapters reset to the same version — see [versioning.md](./versioning.md)):

1. Publish **core**
2. Publish **react**
3. Publish **react-native**

Adapter-only patches: run only that adapter’s workflow.

Bump versions and changelogs in a PR **before** running publish, on a `release/<package>/<version>` branch.

Full sequence for a release:

1. Merge the feature and fix branches that make up the release.
2. Open the release PR (versions, `VERSION` constants, changelogs) and let CI pass.
3. Optionally dry-run the publish workflows from the release branch to check version consistency.
4. Merge the release PR into `main`.
5. Run the **Publish \*** workflows from `main`, `core` first.

## Secrets

| Secret      | Purpose                                                   |
| ----------- | --------------------------------------------------------- |
| `NPM_TOKEN` | Token with publish access to the `@majornutcracker` scope |

Repo → Settings → Secrets and variables → Actions → `NPM_TOKEN`.

## Related

- [versioning.md](./versioning.md)
- [branching.md](./branching.md)
- `.github/workflows/ci.yml`
- `.github/workflows/publish-*.yml`
- `scripts/publish-package.mjs`
