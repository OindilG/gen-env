# @oindilg/gen-env

Generate TypeScript environment variable declarations (`env/types/env.d.ts`) from your project's `.env` file, with automatic runtime detection for **Bun** and **Node.js**.

## Features

- **Zero-config CLI** — Run `gen-env` in your project root to generate `env/types/env.d.ts` from `.env`.
- **Automatic runtime detection** — Detects whether your project uses **Bun** or **Node.js** and emits the matching TypeScript declaration (`declare module "bun"` vs `declare global { namespace NodeJS { interface ProcessEnv } }`).
- **Required vs. optional keys** — Variables with values (`API_KEY=secret`) are typed as required (`string`), while empty keys (`DEBUG=`) are typed as optional (`?: string`).
- **Comment & blank-line safe** — Ignores `#` comments and empty lines in `.env`.

## Requirements

- **TypeScript** `^5` (`peerDependency`)
- A `.env` file in the project root where the command is run

## Installation

Using **bun**:

```bash
bun add -d @oindilg/gen-env
```

Using **npm**:

```bash
npm install -D @oindilg/gen-env
```

Using **pnpm**:

```bash
pnpm add -D @oindilg/gen-env
```

Using **yarn**:

```bash
yarn add -D @oindilg/gen-env
```

You can also run it directly without installing globally:

```bash
bunx @oindilg/gen-env
# or
npx @oindilg/gen-env
```

## Usage

### CLI

Make sure you have a `.env` file in your project root, then run:

```bash
gen-env
```

Or add it as a script in your `package.json`:

```json
{
  "scripts": {
    "gen:env": "gen-env"
  }
}
```

### Programmatic API

`@oindilg/gen-env` also exports `main()` as an ES module:

```ts
import { main } from "@oindilg/gen-env";

main();
```

## Example Output

Given the following `.env`:

```env
# Server configuration
PORT=3000
DATABASE_URL=postgres://localhost:5432/mydb
OPTIONAL_TOKEN=
```

Running `gen-env` writes `env/types/env.d.ts`:

### Bun Projects

```ts
// Auto-generated from .env — do not edit manually
declare module "bun" {
  interface Env {
    PORT: string;
    DATABASE_URL: string;
    OPTIONAL_TOKEN?: string;
  }
}
```

### Node.js Projects

```ts
// Auto-generated from .env — do not edit manually
export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT: string;
      DATABASE_URL: string;
      OPTIONAL_TOKEN?: string;
    }
  }
}
```

> **TypeScript Tip:** If your `tsconfig.json` restricts `include` (for example, `"include": ["src"]`), make sure to include `"env/types/env.d.ts"` (or `"env"`) so TypeScript picks up the generated declarations:
>
> ```json
> {
>   "include": ["src", "env/types/env.d.ts"]
> }
> ```

## How Runtime Detection Works

`@oindilg/gen-env` inspects your project root (`process.cwd()`) in the following order:

1. **Bun lockfiles**: Presence of `bun.lock` or `bun.lockb` → `bun`
2. **`package.json` heuristics**: `packageManager` starting with `"bun"`, or any entry in `scripts` containing `"bun "` → `bun`
3. **Node.js lockfiles**: Presence of `package-lock.json`, `yarn.lock`, or `pnpm-lock.yaml` → `nodejs`
4. **Fallback**: If none of the above match, runtime is treated as `unknown` and a placeholder comment (`// Can not generate file.`) is written.

## Development

```bash
# Install dependencies
bun install

# Build TypeScript output to dist/
bun run build
```

## Repository

- GitHub: [OindilG/gen-env](https://github.com/OindilG/gen-env)
