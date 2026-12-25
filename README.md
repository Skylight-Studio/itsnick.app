# itsnick.app

Personal landing page for Nick Harris. One static HTML file, no framework, no build
step. The only JavaScript is the visit counter. Hosted on Vercel.

## Layout

| Path | Purpose |
| --- | --- |
| `index.html` | The entire page: markup, inline CSS, and one JSON-LD `@graph` block |
| `visits.js` | Visit counter (PostHog project 529882, split by `$host`): cookieless, production host only |
| `robots.txt` | Crawler policy, sitemap and llms.txt pointers |
| `sitemap.xml` | Single URL; `lastmod` is maintained by hand |
| `llms.txt` | Plain-text bio and link set for LLM-native discovery |
| `og-image.png` | 1200x630 social preview card |
| `nick.webp` | 320x320 portrait, the LCP element |
| `*.png`, `favicon.*`, `site.webmanifest` | Icon set |
| `vercel.json` | Security headers and cache policy |
| `.github/workflows/indexnow.yml` | Pings IndexNow when page content changes |

## Local preview

Any static server works, since there is nothing to compile:

```
python -m http.server 3000
```

Then open <http://localhost:3000>. Note that `vercel.json` headers and `cleanUrls`
are not applied by a plain static server; use `vercel dev` to exercise those.

## Deploying

`main` deploys to production on push. To deploy by hand:

```
vercel --prod --scope skylight-studio
```

If a push to `main` does not produce a deployment, check that the Git
connection is still live before debugging anything else:

```
vercel project inspect itsnick.app --scope skylight-studio
```

Two things silently break this link, and both leave the project *looking*
correctly connected:

- **Transferring the repository between GitHub owners** invalidates the stored
  Git credential. The project keeps reporting the right repository and branch,
  but no push deploys. This went unnoticed here for roughly three months.
- **Deleting and recreating the repository** changes its GitHub `id`, while
  Vercel keeps caching the old one. `vercel git connect` reports "already
  connected" and changes nothing.

In both cases the fix is `vercel git disconnect` followed by
`vercel git connect`. Afterwards, confirm Vercel's `repoId` matches
`gh api repos/Skylight-Studio/itsnick.app -q .id`, then push and confirm a
deployment with `source: git` actually appears.

## Editing notes

- **Structured data** lives in a single `@graph` with three nodes (`Person`,
  `WebSite`, `ProfilePage`) cross-referenced by `@id`. Edit the `Person` node
  only; the others point at it. Validate at
  <https://validator.schema.org/> after changes.
- **The bio appears in four places** and they should stay in sync: the `<meta
  name="description">`, the `og:description`, the `Person.description` in
  JSON-LD, and `llms.txt`.
- **Dark mode** is driven entirely by CSS custom properties under
  `@media (prefers-color-scheme: dark)`. Add new colours as tokens on `:root`
  rather than as literals, or they will not theme.
- **`sitemap.xml` `lastmod` is manual.** Bump it when the page content changes.
- **The social card** is generated, not hand-drawn. Regenerate it if the portrait
  or the tagline changes, then bump `lastmod` so IndexNow re-pings.
- **CSP is strict** (`script-src 'self'`). Any inline or third-party script will
  be blocked until `vercel.json` is updated to match. The visit counter fits inside it
  because `/ingest/*` is forwarded to PostHog by the rewrites in `vercel.json`.
