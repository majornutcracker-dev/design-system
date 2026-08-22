# Publishing

Packages are published from **GitHub Actions** only, via **manual** workflows. Nothing publishes on push or PR.

## CI (automatic)

Workflow **CI** runs on every push and pull request targeting `main`: format, lint, typecheck, build.

## Publish (manual)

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

Bump versions and changelogs in a PR **before** running publish.

## Secrets

| Secret      | Purpose                                                   |
| ----------- | --------------------------------------------------------- |
| `NPM_TOKEN` | Token with publish access to the `@majornutcracker` scope |

Repo → Settings → Secrets and variables → Actions → `NPM_TOKEN`.

## Related

- [versioning.md](./versioning.md)
- `.github/workflows/ci.yml`
- `.github/workflows/publish-*.yml`
- `scripts/publish-package.mjs`
