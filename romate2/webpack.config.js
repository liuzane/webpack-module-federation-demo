// Bases
const path = require('path');

// Plugins
const { ModuleFederationPlugin } = require("webpack").container;

// Dependencies
const deps = require('./package.json').dependencies;

// Output Directory
const outputDir = path.resolve(__dirname, '../dist/remote2');

module.exports = {
  entry: './src/bootstrap.js',

  output: {
    filename: '[name].js',
    path: outputDir,
  },

  devServer: {
    port: 1002,
    static: outputDir,
  },

  optimization: {
    // Named chunk ids
    // https://webpack.js.org/configuration/optimization/#optimizationchunkids
    chunkIds: 'named',
   },

  plugins: [
    new ModuleFederationPlugin({
      name: 'remote2',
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
          shareScope: 'react19',
        },
        'react-dom': {
          singleton: true,
          requiredVersion: deps['react-dom'],
          shareScope: 'react19',
        },
        'react-dom/client': {
          singleton: true,
          requiredVersion: deps['react-dom'],
          shareScope: 'react19',
        }
      },
    }),
  ],
};