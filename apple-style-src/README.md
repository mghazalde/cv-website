# Apple-style portfolio view

`site/index.html` remains the default. Its optional Apple Style link opens the static `/apple-style/` route on the same host. The alternate view shares the language and theme keys (`cvlang`, `cvtheme`), CV PDFs and Playwright specimens with the original. Its back arrow returns to the original. Neither view depends on an Instinct account or embeds the private preview. The shipped control uses a neutral icon, not the Apple logo.

From the repo root, build after changes to the alternate view:

```sh
cd apple-style-src
npm ci
npm run build
```

Commit both source and the rebuilt `site/apple-style/assets/` files. The existing Cloudflare Pages workflow deploys `site/`; it does not install these build dependencies in production. Portfolio copy is mirrored from `site/index.html`; when updating facts, sections or translations, edit both the original and the alternate view sources. JMeter results are fetched as before and continue to describe runs against the existing site.

Test locally by serving `site/`, then visit `/` and `/apple-style/`. The Playwright suite includes same-origin switch, return, shared preferences, direct route and overflow checks.
