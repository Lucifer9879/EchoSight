module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Required for react-native-worklets (VisionCamera frame processors)
      'react-native-worklets/plugin',
      // Required for react-native-reanimated (Animated API)
      'react-native-reanimated/plugin',
    ],
  };
};
