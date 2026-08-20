# @majornutcracker/design-system

Agnostic design system for web and React Native. Monorepo powered by Yarn workspaces and Turborepo.

## Packages

| Package                                       | Description                                 |
| --------------------------------------------- | ------------------------------------------- |
| `@majornutcracker/design-system-core`         | Framework-agnostic tokens and theme helpers |
| `@majornutcracker/design-system-react`        | React components                            |
| `@majornutcracker/design-system-react-native` | React Native components                     |

## Requirements

### Toolchain

- Node `>=20` (see `.nvmrc`, currently `22.23.1`)
- Yarn `1.22`
- Turborepo `^2.5` with Terminal UI (`"ui": "tui"` in `turbo.json`) for interactive dev/native tasks

### Environment variables (Turbo pass-through)

Turbo forwards these from your shell to all tasks (`globalPassThroughEnv`):

| Variable           | Purpose                                                     |
| ------------------ | ----------------------------------------------------------- |
| `ANDROID_HOME`     | Android SDK (required for `dev:react-native:android`)       |
| `ANDROID_SDK_ROOT` | Same as `ANDROID_HOME` (compatibility)                      |
| `JAVA_HOME`        | JDK 17 for Gradle                                           |
| `GRADLE_USER_HOME` | Gradle cache/daemon dir (optional; defaults to `~/.gradle`) |
| `HOME`             | User home                                                   |
| `PATH`             | Must include Java, Android SDK tools, and Node              |

Android tasks (`android`) also pass through the same set explicitly. iOS tasks (`ios`) pass through `PATH` only — Xcode is resolved from your system install.

Configure these in `.zshrc` (or your shell profile) before running native commands via Turbo.

### Interactive tasks

These Turbo tasks run with `"persistent": true` and `"interactive": true` (Expo/Next need a real TTY):

- `dev` — Next.js and Expo Metro
- `android` — `expo run:android`
- `ios` — `expo run:ios`

Run them from a terminal (not a non-interactive runner). Turbo uses its TUI to attach stdin to the child process.

## Scripts

```bash
yarn install
yarn build
yarn typecheck
yarn clean
yarn dev:react              # Next.js example on :3000
yarn dev:react-native       # Expo Metro (bare workflow)
yarn dev:react-native:prebuild  # Generate native ios/ android/ projects
yarn dev:react-native:android   # expo run:android
yarn dev:react-native:ios       # expo run:ios
```

Bare Expo workflow for `example-react-native`:

1. `yarn build` — compile workspace packages
2. `yarn dev:react-native:prebuild` — first time or after native config changes
3. `yarn dev:react-native:android` or `yarn dev:react-native:ios` — native build + run
4. `yarn dev:react-native` — Metro only (when native projects already exist)

## Examples

| App                         | Stack                   | Command                                                     |
| --------------------------- | ----------------------- | ----------------------------------------------------------- |
| `apps/example-react`        | Next.js 15              | `yarn dev:react`                                            |
| `apps/example-react-native` | Expo 57 + Router (bare) | `yarn dev:react-native` / `:prebuild` / `:android` / `:ios` |

Run `yarn build` first so workspace packages emit `dist/` before starting the examples.

## Usage

```ts
import {
  color,
  createTheme,
  lightTheme,
  darkTheme,
} from "@majornutcracker/design-system-core";

const theme = createTheme({ mode: "dark" });
const primary = color.green[600];
```

```tsx
import { ThemeProvider, Button } from "@majornutcracker/design-system-react";

<ThemeProvider mode="light">
  <Button variant="primary">Save</Button>
</ThemeProvider>;
```

```tsx
import { Button } from "@majornutcracker/design-system-react-native";
```

### Tokens

- `color` — raw palette (`gray`, `green`, `red`, `blue`, `violet`, `amber`, scales 50–950)
- `theme.color` — semantic roles (`primary`, `onPrimary`, `background`, `surface`, `error`, …)
- `theme.mode` — `"light"` | `"dark"`

## Structure

```
apps/
  example-react/
  example-react-native/
packages/
  core/
  react/
  react-native/
```
