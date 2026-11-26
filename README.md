# JacktheGuide

"Jack, the Guide" is a website concept for Jack Leddington, a proposed fishing and small-game guide in Salida, Colorado. It is a demo only: **not accepting bookings**, no payments, no contact form, and every page is marked `noindex`.

## Ordinary preview

```sh
bun install      # or: npm install
bun run dev      # http://localhost:8080
bun run build    # normal Lovable build (Cloudflare Worker output in dist/)
```

## GitHub Pages build (repository `JacktheGuide`)

```sh
bun run build:pages   # GITHUB_PAGES=true vite build + scripts/finalize-pages.mjs
```

Output folder: `dist/client`. It contains prerendered `index.html`, `about/`, `trips/` and `plan/` pages, the five photos, a `404.html` fallback and `.nojekyll`, all under the base path `/JacktheGuide/`. The normal build is unchanged when `GITHUB_PAGES` is not set.

To preview locally: copy `dist/client` to a folder named `JacktheGuide` inside an empty directory, serve that directory (for example `python3 -m http.server`), and open `http://localhost:8000/JacktheGuide/`.

### Deploying

1. Push this source to a GitHub repository named exactly `JacktheGuide`, on the `main` branch.
2. In GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The workflow `.github/workflows/deploy-pages.yml` builds and deploys on every push to `main` (or run it manually). The run summary shows the site URL, `https://<owner>.github.io/JacktheGuide/`.

No custom domain or CNAME is configured, and no credentials are stored in the repository.

## Source export

This repository is a one-time source export of a Lovable project. No live Lovable/GitHub sync is connected; changes made in one place do not appear in the other automatically.

Photos live in `src/assets/photos/` and are AI-created images based on a supplied photograph of Jack. Scenes, guests and trip locations are illustrative.

