# `@majornutcracker/design-system-react`

React (web) components built on [`@majornutcracker/design-system-core`](https://github.com/majornutcracker-dev/design-system/tree/main/packages/core).

## Install

```bash
yarn add @majornutcracker/design-system-react @majornutcracker/design-system-core
```

**Peers:** `react` `>=18`, `react-dom` `>=18`.

## Basic usage

```tsx
import { ThemeProvider, Button } from "@majornutcracker/design-system-react";

<ThemeProvider mode="light">
  <Button variant="primary">Save</Button>
</ThemeProvider>;
```

Full API and props: **[REFERENCE.md](./REFERENCE.md)**.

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
