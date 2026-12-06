import { Link, Links, Meta, Outlet, Scripts, isRouteErrorResponse } from "react-router";
import type { ReactNode } from "react";
import type { Route } from "./+types/root";

export function Layout({ children }: { children: ReactNode }) {
  return (
    // The page's inline script and interactions add classes to <html> before hydration.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {/* GitHub Pages serves the "/" prerender for /index.html too; rewrite the URL before
            hydration so the client matches the same route the HTML was rendered for. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(/\\/index\\.html$/.test(location.pathname))history.replaceState(history.state,'',location.pathname.slice(0,-10)+location.search+location.hash)",
          }}
        />
        <Meta />
        <Links />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  if (!notFound) console.error(error);
  return (
    <main
      style={{ padding: "4rem 1.5rem", fontFamily: "system-ui, sans-serif", textAlign: "center" }}
    >
      <title>
        {notFound ? "Page not found | DAV Fintech Solutions" : "Error | DAV Fintech Solutions"}
      </title>
      <h1>{notFound ? "Page not found" : "Something went wrong"}</h1>
      <p>
        <Link to="/">← Back to home</Link>
      </p>
    </main>
  );
}
