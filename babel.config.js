module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // NOTE: react-native-reanimated/plugin must be last in plugins array
      // Temporarily disabled until react-native-worklets is installed
      // 'react-native-reanimated/plugin',
    ],
  };
};
