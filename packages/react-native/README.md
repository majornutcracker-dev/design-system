# `@majornutcracker/design-system-react-native`

React Native components built on [`@majornutcracker/design-system-core`](https://github.com/majornutcracker-dev/design-system/tree/main/packages/core).

## Install

```bash
yarn add @majornutcracker/design-system-react-native @majornutcracker/design-system-core
```

**Peers:** `react` `>=18`, `react-native` `>=0.73`.

## Basic usage

```tsx
import { createTheme } from "@majornutcracker/design-system-core";
import { Button } from "@majornutcracker/design-system-react-native";

const theme = createTheme({ mode: "light" });

<Button theme={theme} variant="primary" onPress={() => {}}>
  Save
</Button>;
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
