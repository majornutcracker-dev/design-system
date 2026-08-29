# `@majornutcracker/design-system-core`

Framework-agnostic design tokens and theme helpers. No React dependency.

## Install

```bash
yarn add @majornutcracker/design-system-core
```

## Basic usage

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

Full API, tokens, and types: **[REFERENCE.md](./REFERENCE.md)**.

## Scripts

```bash
yarn build
yarn dev
yarn typecheck
yarn lint
yarn clean
```

## Docs

- [REFERENCE.md](./REFERENCE.md) — complete API
- [CHANGELOG.md](./CHANGELOG.md)
- [Versioning](https://github.com/majornutcracker-dev/design-system/blob/main/docs/versioning.md)

## License

MIT — see [LICENSE](./LICENSE).
