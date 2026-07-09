---
name: new-component
description: Scaffold a new Crestline UI component (component + CSS module + stories + barrel export) following project conventions. Use when the user asks to add/create a new component to @crestline/ui.
---

# New Crestline Component

Scaffold a component in `packages/ui/src/components/<Name>/`. `<Name>` is PascalCase (e.g. `Badge`, `IconButton`). Read `CLAUDE.md` first if conventions are unclear; this skill assumes them.

## Steps
1. Create the three files below under `packages/ui/src/components/<Name>/`.
2. Add the barrel export to `packages/ui/src/index.ts` (component + its prop/type unions).
3. Run `npx tsc -p packages/ui/tsconfig.json --noEmit` to verify. Do **not** start Storybook unless asked.

Ask the user for the prop axes only if not given. Default a component to no variants unless the user specifies them. Map enumerated unions to CSS classes; booleans use the `is*` prefix.

## Template: `<Name>.tsx`
```tsx
import type { ComponentPropsWithRef } from 'react'
import styles from './<Name>.module.css'

export type <Name>Size = 'sm' | 'md' | 'lg' // adjust/remove axes per request

export interface <Name>Props extends ComponentPropsWithRef<'div'> {
  size?: <Name>Size
}

export function <Name>({ size = 'md', className, children, ref, ...props }: <Name>Props) {
  const classes = [styles.root, styles[size], className].filter(Boolean).join(' ')
  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
}
```
- Pick the right root element and `ComponentPropsWithRef<'...'>`.
- For a prop→class map use `satisfies Record<Union, string | undefined>`.

## Template: `<Name>.module.css`
```css
.root {
  font-family: var(--font-sans);
  /* Use semantic token aliases only — never raw ramp values. */
}

.sm { font-size: var(--text-sm); }
.md { font-size: var(--text-base); }
.lg { font-size: var(--text-lg); }
```
For per-option theming, set local `--<name>-*` vars in the option class and read them in `.root`.

## Template: `<Name>.stories.tsx`
```tsx
import type { Meta, StoryObj } from '@storybook/react-vite'
import { <Name>, type <Name>Size } from './<Name>'

const meta = {
  title: 'Components/<Name>',
  component: <Name>,
  tags: ['autodocs'],
  args: { children: '<Name>', size: 'md' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof <Name>>

export default meta
type Story = StoryObj<typeof meta>

const sizes: <Name>Size[] = ['sm', 'md', 'lg']

// Enumerated props: one mapped row per axis.
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {sizes.map((s) => (
        <<Name> key={s} {...args} size={s}>{s}</<Name>>
      ))}
    </div>
  ),
}

// Boolean/state props: simple args-only stories.
// export const Disabled: Story = { args: { disabled: true } }
```
- Wire event handlers (`onClick`, etc.) in `meta.args` with `fn()` from `storybook/test`.

## Barrel export (`packages/ui/src/index.ts`)
```ts
export { <Name> } from './components/<Name>/<Name>'
export type { <Name>Props, <Name>Size } from './components/<Name>/<Name>'
```
