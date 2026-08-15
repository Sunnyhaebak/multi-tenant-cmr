const { merge } = require('webpack-merge')
const common = require('./webpack.common.config')
const webpack = require('webpack')

module.exports = merge(common, {
  mode: 'development',
  devtool: 'eval-source-map',
  devServer: {
    port: 3000,
    hot: true,
    historyApiFallback: true,
    proxy: [
      {
        context: ['/api'],
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    ],
  },
  plugins: [
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify('development'),
      'process.env.API_BASE_URL': JSON.stringify('/api'),
      'process.env.CLIENT_MOCK_DATA': JSON.stringify(process.env.CLIENT_MOCK_DATA || 'false'),
    }),
  ],
})
