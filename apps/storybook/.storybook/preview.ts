import React from 'react'
import type { Preview, Decorator } from '@storybook/react-vite'
// Load design tokens so component styles resolve their CSS variables.
import '../../../packages/ui/src/styles/tokens.css'

// Sync Storybook's theme toolbar with Crestline's [data-theme] tokens, and
// render each story on the themed --color-bg surface so a11y contrast checks
// measure against the real background (not Storybook's default canvas).
const withTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme === 'dark' ? 'dark' : 'light'
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme)
  }
  return React.createElement(
    'div',
    {
      'data-theme': theme,
      style: {
        background: 'var(--color-bg)',
        color: 'var(--color-text)',
        padding: '2rem',
        minHeight: '100vh',
      },
    },
    React.createElement(Story),
  )
}

const preview: Preview = {
  decorators: [withTheme],
  initialGlobals: {
    theme: 'light',
  },
  globalTypes: {
    theme: {
      description: 'Crestline color theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    // Introduction is the first leaf in the sidebar, so it's the default
    // landing view when the Storybook opens at its root URL.
    options: {
      storySort: {
        order: ['Introduction', 'Components', '*'],
      },
    },
  },
}

export default preview
