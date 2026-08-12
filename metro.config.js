const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const exclusionListModule = require('metro-config/private/defaults/exclusionList');
const exclusionList = exclusionListModule.default ?? exclusionListModule;

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    blockList: exclusionList([
      /node_modules[/\\].*[/\\]android[/\\]build[/\\].*/,
      /node_modules[/\\].*[/\\]ios[/\\]build[/\\].*/,
    ]),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
