const path = require(`path`);

module.exports = {
  resolve: {
    extensions: ["*", ".js", ".jsx", ".vue"],
    symlinks: false,
    alias: {
      "@": path.resolve(__dirname, "../src"),
      vue$: "vue/dist/vue.esm-bundler.js",
      vue: path.resolve(__dirname, `../node_modules/vue`),
    },
  },
};
