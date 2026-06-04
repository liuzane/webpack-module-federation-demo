// Bases
const path = require('path');

// Plugins
const { ModuleFederationPlugin } = require("webpack").container;

// Dependencies
const deps = require('./package.json').dependencies;

// Output Directory
const outputDir = path.resolve(__dirname, '../dist/remote3');

module.exports = {
  entry: './src/bootstrap.js',

  output: {
    filename: 'bootstrap.js',
    path: outputDir,
  },

  devServer: {
    port: 1003,
    static: outputDir,
  },

  plugins: [
    new ModuleFederationPlugin({
      name: 'remote3',
      filename: 'remoteEntry.js',
      exposes: {
        './remoteModule': './src/exposes.js',
      },
      shared: {
        lodash: { 
          import: false,
          singleton: true,
          requiredVersion: '*',
        },
        react: {
          singleton: true,
          requiredVersion: deps.react,
        },
        'react-dom': {
          singleton: true,
          requiredVersion: deps['react-dom'],
        },
        'react-dom/client': {
          singleton: true,
          requiredVersion: deps['react-dom'],
        }
      },
    }),
  ],
};