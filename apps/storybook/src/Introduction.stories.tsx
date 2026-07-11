// This file lives in apps/storybook (not the ui package, which is configured
// for the automatic JSX runtime), so React must be in scope for the JSX below.
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../../../packages/ui/src/components/Button/Button'
import { Badge } from '../../../packages/ui/src/components/Badge/Badge'

const NPM_URL = 'https://www.npmjs.com/package/@crestline/ui'
const GITHUB_URL = 'https://github.com/ValentinaPanic/crestline'

const meta: Meta = {
  title: 'Introduction',
  parameters: {
    // A welcome page, not a component demo — hide the addons panel and let the
    // content own the full canvas.
    layout: 'fullscreen',
    options: { showPanel: false },
  },
}

export default meta
type Story = StoryObj

const Crest = () => (
  <svg width="56" height="56" viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="7" fill="var(--color-primary)" />
    <path
      d="M5.5 22.5 L16 8.5 L26.5 22.5"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.5 22.5 L16 15.2 L21.5 22.5"
      fill="none"
      stroke="var(--color-purple-300)"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const components: Array<[string, string]> = [
  ['Button', 'Solid / outline / ghost across six semantic colors and three sizes.'],
  ['TextField', 'Labelled input with variants, sizes, and error / success states.'],
  ['Badge', 'Compact status label — solid, subtle, and outline styles.'],
  ['Indicator', 'Count or dot marker anchored to any element.'],
  ['Spinner', 'Accessible loading indicator (ring or dots).'],
  ['Card', 'Composable surface with Header / Body / Footer slots.'],
]

const Welcome = () => (
  <div style={{ maxWidth: 760, margin: '0 auto', fontFamily: 'var(--font-sans)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Crest />
      <div>
        <h1 style={{ margin: 0, fontSize: 'var(--text-3xl)', letterSpacing: '-0.02em' }}>
          Crestline&nbsp;UI
        </h1>
        <p style={{ margin: '4px 0 0', color: 'var(--color-text-muted)', fontSize: 'var(--text-lg)' }}>
          A small, modern, themeable React component library.
        </p>
      </div>
    </div>

    <p style={{ fontSize: 'var(--text-lg)', lineHeight: 'var(--leading-normal)', marginTop: 28 }}>
      Accessible, themeable components styled with <strong>CSS Modules</strong> and{' '}
      <strong>semantic design tokens</strong> — no Tailwind, no CSS-in-JS, no runtime style engine.
      Override the tokens to retheme every component at once. Ships as ESM + CJS with full
      TypeScript types, built for React&nbsp;19 (works with 18+).
    </p>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        background: 'var(--color-bg-subtle)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: '14px 16px',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-base)',
        marginTop: 8,
      }}
    >
      <span>
        <span style={{ color: 'var(--color-text-muted)', userSelect: 'none' }}>$ </span>
        npm install @crestline/ui
      </span>
    </div>

    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
      <a href={NPM_URL} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
        <Button color="primary">View on npm</Button>
      </a>
      <a href={GITHUB_URL} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
        <Button variant="outline" color="neutral">
          GitHub repo
        </Button>
      </a>
    </div>

    <h2 style={{ fontSize: 'var(--text-xl)', marginTop: 40, marginBottom: 8 }}>Components</h2>
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
      {components.map(([name, desc]) => (
        <li
          key={name}
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 12,
            padding: '10px 0',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <span style={{ minWidth: 96, fontWeight: 'var(--font-bold)' }}>{name}</span>
          <span style={{ color: 'var(--color-text-muted)' }}>{desc}</span>
        </li>
      ))}
    </ul>

    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginTop: 28 }}>
      <Button size="sm">Primary</Button>
      <Button size="sm" variant="outline" color="success">
        Outline
      </Button>
      <Button size="sm" variant="ghost" color="danger">
        Ghost
      </Button>
      <Badge color="success">Stable</Badge>
      <Badge variant="solid" color="primary">
        v0.1
      </Badge>
      <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
        Use the sidebar to browse every component &rarr;
      </span>
    </div>
  </div>
)

export const Docs: Story = {
  name: 'Welcome',
  render: () => <Welcome />,
}
