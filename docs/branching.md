# Branching

From the first release (`0.1.0`) onward, `main` is always releasable: everything published to npm is built from it. All work happens on branches and reaches `main` through a reviewed pull request — no direct pushes.

## Branch naming

```
<type>/<scope>/<short-description>
```

Example: `fix/react/button-disabled-opacity`

### `<type>`

Same vocabulary as commit messages, so a branch prefix matches the commits inside it. Enforced on commits by [Commitlint](../commitlint.config.cjs) (`@commitlint/config-conventional`).

| Type       | Use for                                           |
| ---------- | ------------------------------------------------- |
| `feat`     | New component, prop, token, or public API         |
| `fix`      | Bug fix in shipped behavior                       |
| `docs`     | README, REFERENCE, `docs/`, community files       |
| `refactor` | Internal restructuring, no API or behavior change |
| `perf`     | Performance work                                  |
| `test`     | Tests only                                        |
| `style`    | Formatting only, no logic                         |
| `build`    | Build setup — `tsup`, `tsconfig`, dependencies    |
| `ci`       | Workflows under `.github/`                        |
| `chore`    | Tooling and housekeeping that fits nothing above  |
| `revert`   | Reverting a previous change                       |
| `release`  | Version bumps and changelogs (branch prefix only) |

`release` is the one prefix with no matching commit type: Commitlint would reject `release: ...`. Commits inside a release branch use `chore`, e.g. `chore(core): bump to 0.2.0`. See [Release branches](#release-branches).

### `<scope>`

The package the work belongs to — the same value you would put in the commit scope.

| Scope                  | Area                                              |
| ---------------------- | ------------------------------------------------- |
| `core`                 | `packages/core`                                   |
| `react`                | `packages/react`                                  |
| `react-native`         | `packages/react-native`                           |
| `example-react`        | `apps/example-react`                              |
| `example-react-native` | `apps/example-react-native`                       |
| `repo`                 | Root tooling, CI, `docs/`, community files, Husky |

### `<short-description>`

Lowercase kebab-case, roughly two to five words, describing the change and not the file touched. When the work tracks an issue, lead with its number.

| Branch                                  | Reads as                                |
| --------------------------------------- | --------------------------------------- |
| `feat/react-native/pressable-ripple`    | New RN feature                          |
| `fix/react/142-button-disabled-opacity` | Fix for issue #142 in the web adapter   |
| `feat/core/amber-color-scale`           | New tokens in `core`                    |
| `docs/repo/branching-policy`            | Docs change at the repo level           |
| `ci/repo/cache-gradle-home`             | Workflow change                         |
| `build/react/externalize-core`          | `tsup` config change in the web adapter |

## Branches that touch more than one package

Name the branch after the package with the **most changes**, or the one the change **originates from** — whichever is clearer, and the same package you would use as the commit scope. A `core` token rename that both adapters must follow is `feat/core/...`, because `core` is the origin.

Prefer splitting first. One package per branch keeps changelogs, version bumps, and reviews aligned with the rules in [versioning.md](./versioning.md). Split when the parts stand on their own; keep them together when the adapters cannot compile without the `core` change in the same commit.

## Release branches

Version bumps get their own branch and their own PR:

```
release/<package>/<version>
```

`<package>` is the one **driving** the release, even though a `core` release also touches both adapters.

| Situation          | Branch                | Contents                                                             |
| ------------------ | --------------------- | -------------------------------------------------------------------- |
| `core` minor/major | `release/core/0.2.0`  | `core` bump plus both adapters reset to `0.2.0` and their `core` pin |
| Adapter-only patch | `release/react/0.1.1` | That adapter's bump only                                             |

A release PR carries **only** release mechanics — `package.json` versions, `src/version.ts` constants, changelogs, and any doc updates. No functional changes; those merge on their own branch first. Tick **Package version bump / release prep** in the PR template.

## Release flow, end to end

Merging a branch publishes nothing. Working branches accumulate entries under `## [Unreleased]` in each changelog; a release branch is what turns that section into a number. Keeping them separate matters because a `core` release touches all three packages at once (adapters reset to `core`'s version), and because when you write a feature you do not yet know whether it will ship as `0.2.0` or `0.3.0`.

Starting point: `0.1.0` published for all three packages.

```
main   *-----------*-----------*-----------*  -> publish
        \         / \         / \         /
         *-------*   \       /   \       /    feat/core/amber-color-scale
                      *-----*     \     /     fix/react/button-disabled-opacity
                                   *---*      release/core/0.2.0
```

1. **`feat/core/amber-color-scale`** — adds tokens to `packages/core`. Touches no `package.json` and no `version.ts`; adds a line to `core`'s changelog under `[Unreleased]`. Approved, squash-merged.
2. **`fix/react/button-disabled-opacity`** — fixes the component, notes it under `[Unreleased]` in `react`'s changelog, leaves versions alone. Approved, squash-merged.

   `main` now holds unpublished work in two packages while npm still serves `0.1.0`. That is the normal resting state: `main` is releasable, you simply have not cut a release yet.

3. **Cut the release.** `core` gained additive API, so it takes a **minor** — `0.2.0` — and both adapters reset to `0.2.0`.
4. **`release/core/0.2.0`** — named after `core` because `core` drives it. Contains only mechanics:
   - `packages/core/package.json` to `0.2.0`
   - `packages/react/package.json` to `0.2.0` **and** its `core` pin to `0.2.0`
   - `packages/react-native/package.json` to `0.2.0` **and** its `core` pin to `0.2.0`
   - all three `src/version.ts` to `"0.2.0"`
   - all three changelogs: move `[Unreleased]` entries under `## [0.2.0] - <date>`

   This PR is the publish request — merging it is the human gate. Dry-run the **Release** workflow from this branch, once per package, to confirm the version-consistency checks pass before merging.

5. **Merge into `main`** and let CI go green.
6. **Publish from `main`** with the manual **Release** workflow, one run per package, in order: `core`, `react`, `react-native`.

### Adapter-only patch

When `core` did not change:

```
main *-------*-------*  -> Release react only
      \     / \     /
       *---*   *---*
  fix/react/..  release/react/0.1.1
```

`release/react/0.1.1` touches `packages/react` alone — its `package.json`, its `version.ts`, its changelog. The `core` pin stays at `0.1.0` because `core` is still `0.1.0`.

### One consequence to expect

In the `core` example, `react-native` is republished at `0.2.0` without having changed. That follows directly from the reset rule: the three packages share one version line. It is the design, not an accident — but it does mean occasionally publishing a package whose code is identical to the previous release.

## Rules

- Branch off the latest `main`. Never branch off another working branch.
- One logical change per branch.
- Keep the commit scope equal to the branch scope: `fix/react/...` carries `fix(react): ...` commits.
- Rebase onto `main` instead of merging `main` in, so history stays linear.
- **Squash merge**, and write the PR title as a Conventional Commit — on a squash the PR title becomes the commit on `main`, and Commitlint's `commit-msg` hook only runs locally, so it never sees that message.
- Delete the branch after merge.

## Hotfixes

There is no separate hotfix branch type. `main` is always releasable, so a broken release is repaired with an ordinary `fix/<package>/...` branch, merged, and shipped as a patch release. Published npm versions are immutable — see [Fixing a bad release](./versioning.md#fixing-a-bad-release).

## `main` protection

`main` is protected by a repository **ruleset** named **Main** (Settings → Rules → Rulesets), not by a classic branch protection rule. It has no bypass actors, so it applies to admins too:

- Require a pull request before merging (no minimum number of approvals: the maintainer who merges is the review gate)
- **Squash merge** only
- Require the **Lint · test · typecheck** status check to pass, on a branch that is up to date with `main`
- Block force pushes and deletions

The example builds (**Build web / Android / iOS (example)**) run on every PR too but are not required, so a slow macOS runner never blocks a merge; check them before merging anything that touches the packages or the apps.

Settings → General → Pull Requests: **Automatically delete head branches** is on and auto-merge is off.

The check name is referenced by the ruleset: renaming the `checks` job in `.github/workflows/ci.yml` requires updating the ruleset in the same change.

## Related

- [versioning.md](./versioning.md) — what to bump and when
- [publishing.md](./publishing.md) — publishing runs from `main` only
- [CONTRIBUTING.md](../CONTRIBUTING.md) — setup, scripts, hooks
