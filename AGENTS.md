# AdaQ Website — Agent Guide

## Stack

React 19, TypeScript 6, Vite 8, Tailwind v4, framer-motion, lucide-react.

Single-page marketing site (`src/App.tsx` is the whole app). No tests, no router, no backend.

## Commands

| Action | Command |
|--------|---------|
| Dev server | `pnpm dev` |
| Build | `pnpm build` (runs `tsc -b && vite build`) |
| Lint | `pnpm lint` (ESLint 10 + typescript-eslint) |
| Preview build | `pnpm preview` |

Package manager is **pnpm**.

## Conventions

- **TypeScript 6** with `erasableSyntaxOnly` — no `enum`, no `namespace`, no parameter properties. Use `const` objects + `as const` or plain union types instead.
- **`verbatimModuleSyntax: true`** — type-only imports need `import type`.
- **Tailwind v4** — uses `@import "tailwindcss"` in CSS, not `@tailwind` directives or `tailwind.config.*`. Configure via CSS `@theme` blocks or `@config` for legacy compat.
- **React Compiler** enabled via `@rolldown/plugin-babel` + `reactCompilerPreset()`. Memoization is handled automatically — avoid unnecessary `useMemo`/`useCallback`/`React.memo`.
- **ESLint 10** flat config (`eslint.config.js`) — `eslint .` runs on all files. Dist ignored globally.
- No test setup exists. No CI.
- `dist/` is in `.gitignore` and is the build output directory.
