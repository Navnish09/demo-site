import type { Config } from "@react-router/dev/config";

// Static build for GitHub Pages (https://navnish09.github.io/demo-site/).
export default {
  appDirectory: "src",
  ssr: false,
  prerender: ["/", "/privacy.html", "/careers.html"],
  basename: "/demo-site/",
} satisfies Config;
