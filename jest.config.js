
module.exports = {
  preset: '@react-native/jest-preset',

  transformIgnorePatterns: [
    'node_modules/(?!((@)?react-native|@react-native-community|@react-navigation|react-native-.*|@react-native-.*|@reduxjs/toolkit|@reduxjs|react-redux|redux|immer)/)',
  ],
};
