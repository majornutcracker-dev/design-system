# Versioning

Packages follow [SemVer](https://semver.org/). Published packages:

| Package                                       | Role                                                                                |
| --------------------------------------------- | ----------------------------------------------------------------------------------- |
| `@majornutcracker/design-system-core`         | Tokens and theme API. Owns **minor** and **major**. Patch is always `0`.            |
| `@majornutcracker/design-system-react`        | React (web) components. Depends on `core`. **Patch-only** between `core` releases.  |
| `@majornutcracker/design-system-react-native` | React Native components. Depends on `core`. **Patch-only** between `core` releases. |

## Bumping package versions

### Rules

- **`core`** only bumps **minor** or **major**. After a bump, its version always ends in `.0` (patch stays `0`). Never publish a `core` patch (`x.y.Z` with `Z > 0`).
- **`react`** and **`react-native`** only bump **patch** when they change without a `core` release.
- When **`core`** releases, both adapters are **reset** to the same version as `core` (`x.y.0`), even if an adapter was already ahead on patches (e.g. `1.3.1`).

### `core` changes

1. Bump `core`:
   - **minor** — additive API, new tokens/themes, non-breaking fixes that ship with `core`
   - **major** — breaking changes to tokens, theme shape, or exports
2. Set **both** `react` and `react-native` to that exact version (`x.y.0`).
3. Point their dependency on `@majornutcracker/design-system-core` to that version.

Example:

| Package        | Before  | After `core` minor |
| -------------- | ------- | ------------------ |
| `core`         | `1.3.0` | `1.4.0`            |
| `react`        | `1.3.1` | `1.4.0` (reset)    |
| `react-native` | `1.3.0` | `1.4.0` (reset)    |

This avoids collisions: if `react` is already `1.3.1`, the next `core` line must be `1.4.0`, not another `1.3.x`.

### Only `react` or only `react-native` changes

No `core` API change:

- Bump **only that package** with a **patch** (`x.y.Z`).
- Leave `core` and the other adapter unchanged.

Example: `core` / `react-native` at `1.3.0`, fix in `react` only → `react` `1.3.0` → `1.3.1`.

### Summary

| What changed        | `core`                                | `react`               | `react-native`        |
| ------------------- | ------------------------------------- | --------------------- | --------------------- |
| `core`              | bump **minor** or **major** (`*.*.0`) | set to same as `core` | set to same as `core` |
| only `react`        | unchanged                             | **patch** only        | unchanged             |
| only `react-native` | unchanged                             | unchanged             | **patch** only        |

**Rule of thumb:** adapters advance with patches under the current `core` minor. The next `core` release opens a new minor/major and snaps both adapters back to `x.y.0`.

## Documentation updates on every release

When you bump a package, update its docs in the same change:

| Artifact       | When                                                                                                                                                        |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CHANGELOG.md` | **Always** — move notes under the new version (Keep a Changelog).                                                                                           |
| `README.md`    | **Always** if install, basic usage, peers, or links changed; keep it short (basic usage only).                                                              |
| `REFERENCE.md` | **When the public API changes** — props, exports, tokens, types, or behavior documented there. Skip only for pure internals with no user-facing API change. |

If `core` changes the theme/token contract, update `core`’s `REFERENCE.md` and check adapter references (`react`, `react-native`) for stale prop or theme docs. Adapter-only patches update that adapter’s changelog and, if needed, its README/REFERENCE.

## Critical dependencies (monorepo)

Runtime versions are pinned at the workspace root via `resolutions` (and apps/examples):

- `react` / `react-dom` — `19.2.3`
- `react-native` — `0.86.2`
- `typescript` — `~6.0.3`
- `@types/react` — `~19.2.2`

**Align the monorepo to `apps/example-react-native` (Expo).** That app is the most constrained and the least tolerant of mismatched versions (`react`, `react-native`, peer tooling). Prefer bumping critical deps when Expo / React Native require it, then bring `example-react` (Next) and the packages into the same versions. Do not let the web example or packages drift ahead of the Expo stack.

Bump those only when upgrading that Expo / React Native line; that is separate from package SemVer above.

## Publishing

Bump versions in a PR, merge to `main`, then run the matching **Publish \*** workflow manually. See [publishing.md](./publishing.md).
