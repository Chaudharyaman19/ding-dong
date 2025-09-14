module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['babel-plugin-dotenv-import', {
      moduleName: '@env',
      path: '.env',
      safe: false,
      allowUndefined: true
    }],
    ['module-resolver', {
      root: ['./src'],
      alias: {
        '@env': './src/config/env.js',
        '@assets': './src/assets',
        '@components': './src/components',
        '@screens': './src/screens',
        '@navigation': './src/navigation',
        '@constants': './src/constants',
        '@redux': './src/redux'
      }
    }]
  ]
};
