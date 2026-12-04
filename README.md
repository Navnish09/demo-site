# DAV Fintech Solutions site (React Router)

The static site in the parent folder (`../index.html`, `../privacy.html`, `../assets/`), rebuilt on React Router v7 (the successor to Remix) running on Node, with pnpm. The page markup, styles and interactions are carried over unchanged.

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm build && pnpm start   # production server, PORT defaults to 3000
```

| Path                                  | Source                                                                              |
| ------------------------------------- | ----------------------------------------------------------------------------------- |
| `src/routes/home.tsx`                 | `../index.html` (also served at `/index.html`)                                      |
| `src/routes/privacy.tsx`              | `../privacy.html` (served at `/privacy.html`)                                       |
| `src/styles.css`                      | `../assets/styles.css`                                                              |
| `src/lib/interactions.js`             | `../assets/main.js`; Lenis now comes from npm                                       |
| `public/`                             | favicon, `site.webmanifest`, `robots.txt`, `sitemap.xml`                            |
| `src/routes/api/{contact,careers}.ts` | Form endpoints. They validate and log submissions; there is no storage backend yet. |
