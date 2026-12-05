import { matchRoutes, type RouteObject } from "react-router";
import { describe, expect, it } from "vitest";

import routes from "@/routes";

const match = (path: string) =>
  (
    matchRoutes(routes as unknown as RouteObject[], path)?.at(-1)?.route as
      { file?: string } | undefined
  )?.file;

describe("App routing", () => {
  it("serves the home page at / and /index.html", () => {
    expect(match("/")).toBe("routes/home.tsx");
    expect(match("/index.html")).toBe("routes/home.tsx");
  });

  it("serves the privacy page at /privacy.html", () => {
    expect(match("/privacy.html")).toBe("routes/privacy.tsx");
  });

  it("serves the careers page at /careers.html", () => {
    expect(match("/careers.html")).toBe("routes/careers.tsx");
  });

  it("falls back to the not-found route", () => {
    expect(match("/nope")).toBe("routes/not-found.tsx");
  });
});
