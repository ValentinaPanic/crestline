import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

// Replace Storybook's default logo/wordmark in the sidebar with the Crestline
// brand, and point it at the GitHub repo. Keeps the manager UI on-brand.
addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Crestline UI',
    brandUrl: 'https://github.com/ValentinaPanic/crestline',
    brandImage: undefined,
    brandTarget: '_blank',
  }),
})
