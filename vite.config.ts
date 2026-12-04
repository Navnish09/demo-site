import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/demo-site/",
  plugins: [reactRouter()],
  resolve: { tsconfigPaths: true },
});
