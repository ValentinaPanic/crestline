import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  // Stories live with the components in the ui package.
  stories: ['../../../packages/ui/src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
}

export default config
