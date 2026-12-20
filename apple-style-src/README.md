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

## Career card brand artwork

The cards show the employer's mark. ITS stays the employer on the Republic Bank client assignment; Aboul Fotouh is the employer for the BMW dealership role. This artwork is display-only, and all company names remain text. These are the marks displayed by the companies today, not reconstructions of their marks at the dates of the roles.

- epay: [Euronet's epay mark](https://www.euronet.com/wp-content/uploads/110424-epay-logo.png), from [Euronet's homepage](https://www.euronet.com/).
- International Turnkey Systems: [ITS mark](https://its.ws/wp-content/uploads/2025/07/ITS-Logo-R-03-300x300.png), from [ITS's homepage](https://its.ws/).
- Aboul Fotouh: [Aboul Fotouh Automotive mark](https://aboulfotouh-egypt.com/wp-content/uploads/2023/10/cropped-Artboard-2-1.png), from [Aboul Fotouh Automotive's homepage](https://aboulfotouh-egypt.com/). The [group's history](https://aboulfotouh-egypt.com/our-history/) documents its BMW dealership origins.
