# Apple-style portfolio view

`site/index.html` serves Interactive Portfolio. The Classic Portfolio link opens `/classic/`, where the Interactive Portfolio link returns to `/`. Both views share language and theme keys (`cvlang`, `cvtheme`), CV PDFs and Playwright specimens. The old `/apple-style/` URL stays as a compatibility route; Cloudflare redirects it to `/` without redirecting its asset paths. Neither view depends on an Instinct account.

From the repo root, build after changes to the alternate view:

```sh
cd apple-style-src
npm ci
npm run build
```

Commit the source, rebuilt `site/apple-style/assets/` files, and `site/classic/lifecycle.{js,css}` when the shared lifecycle cards change. The existing Cloudflare Pages workflow deploys `site/`; it does not install these build dependencies in production. Portfolio copy is mirrored from `site/classic/index.html`; when updating facts, sections or translations, edit both the original and the alternate view sources. JMeter results are fetched as before and continue to describe runs against the existing site.

Test locally by serving `site/`, then visit `/` and `/classic/`. The Playwright suite includes same-origin switch, return, shared preferences, direct route and overflow checks.

## Career card brand artwork

The cards show the employer's mark. ITS stays the employer on the Republic Bank client assignment; Aboul Fotouh is the employer for the BMW dealership role. This artwork is display-only, and all company names remain text. These are the marks displayed by the companies today, not reconstructions of their marks at the dates of the roles.

- epay: [Euronet's epay mark](https://www.euronet.com/wp-content/uploads/110424-epay-logo.png), from [Euronet's homepage](https://www.euronet.com/).
- International Turnkey Systems: [ITS mark](https://its.ws/wp-content/uploads/2025/07/ITS-Logo-R-03-300x300.png), from [ITS's homepage](https://its.ws/).
- Aboul Fotouh: [Aboul Fotouh Automotive mark](https://aboulfotouh-egypt.com/wp-content/uploads/2023/10/cropped-Artboard-2-1.png), from [Aboul Fotouh Automotive's homepage](https://aboulfotouh-egypt.com/). The [group's history](https://aboulfotouh-egypt.com/our-history/) documents its BMW dealership origins.
