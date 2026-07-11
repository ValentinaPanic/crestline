import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  // The Introduction lives in the storybook app; component stories live with
  // the components in the ui package.
  stories: [
    '../src/**/*.stories.@(ts|tsx)',
    '../../../packages/ui/src/**/*.stories.@(ts|tsx)',
  ],
  addons: ['@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  // Serve the custom favicon so it can override Storybook's default.
  staticDirs: ['../public'],
  // Set the browser-tab title and swap the default Storybook favicon. The
  // injected <link rel="icon"> comes after Storybook's own, so it wins.
  managerHead: (head) => `
    ${head}
    <title>Crestline UI</title>
    <link rel="icon" type="image/svg+xml" href="./crestline-favicon.svg" />
  `,
}

export default config
