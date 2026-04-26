const path = require('path');

/**
 * This is used by react-app-rewired to override various configs (e.g. webpack)
 * that are hidden by Create-React-App.
 * */

module.exports = function override(config) {

  config.resolve.alias = {
    ...config.resolve.alias,
    react: path.join(__dirname, './node_modules/react'),
    'react-router': path.join(__dirname, './node_modules/react-router'),
  }

  return config;
};