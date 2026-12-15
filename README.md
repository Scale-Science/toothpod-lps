# toothpod-lps

Static landing pages for Toothpod, hosted on GitHub Pages.

| Page | Path |
| --- | --- |
| Cavity listicle | `/cavity-listicle/` |
| Hygienist advertorial | `/hygienist-advertorial/` |

The site root redirects to toothpod.co. Every page has `noindex` so search engines leave it out.

## Prices in USD or CAD

Visitors from Canada see CAD prices and everyone else sees USD.

- **Where the prices come from:** `assets/prices.js` holds the current prices from toothpod.co, for both currencies. Don't edit it by hand.
- **How they stay current:** the `Update prices and deploy` workflow runs every 6 hours, on every push to `main`, and on demand from the Actions tab. It reads toothpod.co's public product data, commits `assets/prices.js` only when a price changed, and redeploys the site. If toothpod.co can't be read, the site keeps the last good prices.
- **How a page picks the currency:**
  1. `?country=CA` or `?country=US` in the URL. Use `?country=CA` on Canada-targeted ad links, and to preview the CAD version.
  2. Otherwise, the time zone on the visitor's device. Canadian time zones get CAD.
  3. Otherwise, USD.
- **How prices are marked in the HTML:** each price is a `<span data-price="monthly.first">$48</span>`, and each currency label is a `<span data-currency>USD</span>`. The USD amounts written in the HTML show if the script doesn't run. `assets/pricing.js` lists every key, such as `monthly.once`, `monthly.first`, `monthly.refill`, `household.first`, `box.first` and `day.first`.

To add a price to new copy, wrap it the same way, for example `<span data-price="household.once">$80</span>`.

## Editing a page

Edit `cavity-listicle/index.html` or `hygienist-advertorial/index.html` and push to `main`. The site redeploys in about a minute. Images live in each page's `img/` folder.

## Packaging: bag or boxes

The pages show Monthly as one 60-piece bag with no individual sachets. Before that, they showed three 20-piece boxes of individually wrapped sachets. Three commits made the switch:

- `b86a1e3`: bag image in the listicle offer and the advertorial sticky bar, and "60 pieces" copy on the listicle
- `c85240a`: advertorial checklist, final offer bullet and FAQ describe one bag
- `978a339`: advertorial "Made for Real Life" describes the bag

To go back to boxes and sachets, revert all three in one go, then push:

```bash
git revert --no-edit 978a339 c85240a b86a1e3
```

Prices aren't affected; they still come from toothpod.co.

## Setup (once)

1. **Pages source:** Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. **Custom domain:** add the subdomain under Settings → Pages → Custom domain. At the DNS provider, add a `CNAME` record from that subdomain to `scale-science.github.io`. Turn on **Enforce HTTPS** once the certificate is issued.
