# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

| Action | Command |
|--------|---------|
| Dev server | `pnpm dev` |
| Build | `pnpm build` (runs `tsc -b && vite build`) |
| Lint | `pnpm lint` (ESLint 10 + typescript-eslint) |
| Preview build | `pnpm preview` |

Package manager is **pnpm**.

## Architecture

Single-page marketing website built as a monolithic SPA. The entire application lives in `src/App.tsx` — there is no router, no multi-page architecture, and no component library abstraction.

**Entry point:** `src/main.tsx` renders `<App />` in strict mode.

**Styling:** Tailwind v4 with CSS `@import "tailwindcss"` syntax. Custom utility classes `.glass-panel` and `.glow-text` are defined in `src/index.css`. CSS variables are scoped to `:root`.

**Build:** Vite 8 bundles the app. `dist/` is the output directory (in `.gitignore`).

## TypeScript Configuration

- **TypeScript 6** with `erasableSyntaxOnly` — `enum`, `namespace`, and parameter properties (`class Foo { constructor(public x: number) {} }`) are forbidden. Use `const` objects with `as const` or plain union types instead.
- **`verbatimModuleSyntax: true`** — type-only imports must use `import type`.
- **ESLint 10** flat config runs via `eslint .` from the root. `dist/` is ignored globally.

## React Configuration

- **React 19** with **React Compiler** enabled via `@rolldown/plugin-babel` + `reactCompilerPreset()` in `vite.config.ts`.
- React Compiler handles auto-memoization, so `useMemo`/`useCallback`/`React.memo` are generally unnecessary. Avoid adding them unless there's a specific performance requirement that needs verification.

## Conventions

- No test setup exists. No CI pipeline is configured.
- `dist/` is the build output and is in `.gitignore`.

## Related Rules

- [AGENTS.md](./AGENTS.md) — Additional stack and convention details.
