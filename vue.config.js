// ...existing code...
const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      "^/api": {
        target: "https://localhost:7075",
        changeOrigin: true,
        secure: false, // set true once your dev cert is trusted
      },
    },
  },
});
