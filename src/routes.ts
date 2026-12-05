import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  // The static site linked to /index.html and /privacy.html; keep those URLs working.
  route("index.html", "routes/home.tsx", { id: "home-index-html" }),
  route("privacy.html", "routes/privacy.tsx"),
  route("careers.html", "routes/careers.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
