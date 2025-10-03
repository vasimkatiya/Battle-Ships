const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/index.js", // your main JS file
  output: {
    filename: "bundle.[contenthash].js", // cache busting
    path: path.resolve(__dirname, "dist"),
    clean: true, // clear old dist files
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"], 
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html", // your custom template
      filename: "index.html",       // output file name
      inject: "body",               // script injected at end of body
    }),
  ],
  devServer: {
    static: "./dist",   // serve from dist
    open: true,         // auto-open browser
    hot: true,          // hot module replacement
    port: 3000          // you can set custom port
  },
  mode: "development",
};
