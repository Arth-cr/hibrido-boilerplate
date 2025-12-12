const path = require('path')

const webpack = require('webpack')
/**
 * Configuração do webpack
 */

module.exports = {
  watch: true,
  watchOptions: {
    ignored: /node_modules/,
  },
  entry: {
    checkout: './src/arquivos/js/checkout6-custom.js',
  },
  output: {
    path: path.resolve(__dirname, './checkout-ui-custom'),
    filename: `checkout6-custom.js`,
  },
  resolve: {
    alias: {
      Helpers: path.resolve(__dirname, '..', 'src/arquivos/js/helpers'),
      Lib: path.resolve(__dirname, '..', 'src/arquivos/js/lib'),
      Config: path.resolve(__dirname, '..', 'src/arquivos/js/config'),
      App: path.resolve(__dirname, '..', 'src/arquivos/js/app'),
      Templates: path.resolve(__dirname, '..', 'src/templates'),
    },
  },
  plugins: [
    new webpack.ProvidePlugin({
      $: 'jquery',
      jQuery: 'jquery',
    }),
  ],
}
