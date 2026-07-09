# Crestline — Project Rules

Crestline is a **publishable React component library** (`@crestline/ui`) in a **npm-workspaces monorepo**. Keep responses lean; this file is the source of truth for conventions so they don't need re-deriving.

## Layout
- `packages/ui` — the publishable package `@crestline/ui`. Components in `src/components/<Name>/`, hooks in `src/hooks/`, design tokens in `src/styles/tokens.css`. Public API is the barrel `src/index.ts`.
- `apps/storybook` — Storybook 10 dev environment (`@crestline/storybook`).

## Commands (always run from the repo root)
- Install: `npm install` (workspaces; never `cd` into a package to install — use `npm install <pkg> -w @crestline/ui`).
- Build the library: `npm run build` (tsup → ESM + CJS + `.d.ts`).
- Typecheck: `npx tsc -p packages/ui/tsconfig.json --noEmit` (covers stories, which the build does not).
- Storybook: `npm run storybook`.

## Build (tsup)
- Outputs ESM (`.js`), CJS (`.cjs`), and declarations to `packages/ui/dist/`.
- `react`, `react-dom`, `react/jsx-runtime` are **external** (peer deps) — never bundle them.
- CSS: component `.module.css` → `dist/index.css` (exported as `@crestline/ui/styles.css`); `tokens.css` → `@crestline/ui/styles/tokens.css`.

## Component conventions
Each component is a folder with three files plus a barrel export:
```
src/components/<Name>/<Name>.tsx
src/components/<Name>/<Name>.module.css
src/components/<Name>/<Name>.stories.tsx
```
- **Styling:** CSS Modules only (no Tailwind, no CSS-in-JS). Reference **semantic token aliases** from `tokens.css` (e.g. `var(--color-primary)`, `var(--space-4)`, `var(--radius-md)`, `var(--focus-ring)`) — **never raw ramp values** (`--color-purple-600`). For per-variant theming, set local `--btn-*`-style vars in the option class and consume them in the base/variant classes.
- **Props:** extend `ComponentPropsWithRef<'element'>`. React 19 — `ref` is a plain prop, **no `forwardRef`**. Spread remaining props onto the root element. Boolean props use the `is*` prefix (`isLoading`, `isRounded`).
- **Variant axes:** `variant` = fill style (`solid | outline | ghost`), `color` = hue. Keep these two axes separate.
- **Exports:** re-export the component **and its prop/type unions** from `src/index.ts`.
- For prop→class maps, use `satisfies Record<Union, string | undefined>` (CSS Module values are `string | undefined` under `noUncheckedIndexedAccess`).

## Story conventions
- One `.stories.tsx` per component with `tags: ['autodocs']`.
- `meta.args` sets sensible defaults; wire event handlers with `fn()` from `storybook/test`.
- `argTypes` controls: `inline-radio` for small unions, `select` for larger ones.
- **Enumerated props** (variant, color, size) each get **one story that maps the union into a single horizontal row** — `<div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>`. Declare the union arrays once at module scope.
- **Boolean/state props** (Loading, Rounded, Disabled) get simple `args`-only stories.

## Storybook 10 gotcha
The "essential" addons (controls, actions, interactions, **docs/autodocs**) are **built into core** — there is no v10 of `@storybook/addon-essentials`, `-interactions`, or `-docs`. Only `@storybook/addon-a11y` is installed. Do not add those packages; they caused the original `ERESOLVE`.

## TypeScript gotchas
- CSS Module imports need the ambient decl in `src/css-modules.d.ts`.
- We're on TS 6, which deprecates `baseUrl`; `tsconfig.base.json` sets `"ignoreDeprecations": "6.0"` so the tsup dts build passes.
