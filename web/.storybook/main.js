// .storybook/main.js

module.exports = {
  stories: ['../src/**/*.stories.tsx'],
  framework: '@storybook/react-webpack5',
  staticDirs: ['../public'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/preset-create-react-app'
  ],
  typescript: {
    // https://github.com/styleguidist/react-docgen-typescript/issues/356
    reactDocgen: false,
  },
};
