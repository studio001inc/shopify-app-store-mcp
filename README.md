# Shopify App Store MCP Server

[![Apify Store](https://img.shields.io/badge/Apify%20Store-shopify--app--store--intel--api-00aa5b)](https://apify.com/studio001/shopify-app-store-intel-api?fpr=fp2m8h)
[![Pricing](https://img.shields.io/badge/Pay--Per--Event-%240.75%20Gold%20%2F%20%240.99%20Free%20per%201K-blue)](https://apify.com/studio001/shopify-app-store-intel-api?fpr=fp2m8h)
[![Transport](https://img.shields.io/badge/MCP-Streamable%20HTTP-purple)](https://mcp.apify.com/?tools=fetch-actor-details,studio001/shopify-app-store-intel-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-gray)](./LICENSE)

Connect **Claude Code, Claude Desktop, Cursor, VS Code, or Windsurf** directly to live **Shopify App Store (`apps.shopify.com`)** search rankings, category catalogs, structured pricing plans, `Built for Shopify` badges, developer metadata, and paginated merchant reviews with developer replies over a single Streamable HTTP MCP URL — no login, `$0.00` proxy cost, and zero headless browsers (`256 MB` pure HTTP/2 SSR vs `2–4 GB` Playwright scrapers).

Powered by **[`studio001/shopify-app-store-intel-api`](https://apify.com/studio001/shopify-app-store-intel-api?fpr=fp2m8h)** on Apify (`$0.75/1K` Gold · `$0.99/1K` Free per app · `$0.40/1K` Gold / `$0.60/1K` Free per review · `$0.00005` start fee · `$0` on 404/WAF blocks · hard `maxTotalChargeUsd` spend cap).

---

## Pinned MCP Endpoint

```text
https://mcp.apify.com/?tools=fetch-actor-details,studio001/shopify-app-store-intel-api
```

- **Protocol:** Streamable HTTP (`Authorization: Bearer <APIFY_TOKEN>` or Apify OAuth sign-in)
- **Tools exposed:**
  - `fetch-actor-details` — free input schema & pricing inspection before running
  - `studio001--shopify-app-store-intel-api` — Shopify App Store keyword search, category scraping, full app detail & merchant review extraction
- **Mix target types freely in one run (`targets[]`):**
  - Search keywords (`"email marketing"`, `"subscriptions"`, `"search:ai upsell"`)
  - Category / collection URLs (`"https://apps.shopify.com/categories/marketing-and-conversion-marketing-email-marketing/all"`, `"category:store-design"`)
  - Direct app handles or URLs (`"klaviyo-email-marketing"`, `"app:omnisend"`, `"https://apps.shopify.com/privy"`)
- **Extracted fields:** `handle`, `name`, `appUrl`, `developerName`, `developerUrl`, `rating`, `reviewCount`, `pricingSummary`, structured `pricingPlans[]` (`name`, `priceText`, `priceAmount`, `currency`, `billingPeriod`, `description`, `features[]`), `categories[]`, `builtForShopify` (strictly scoped to `#adp-hero` & `#app-details` — zero similar-app false positives), `tagline`, `launchedDate`, `idempotencyKey`, and optional merchant reviews (`merchantName`, `country`, `tenure`, `starRating`, `reviewBody`, `developerReply`, `replyDate`).

---

## Open Endpoint (Tool List Without a Token)

```text
https://shopify-app-store-mcp.studio001.dev/mcp
```

- `initialize` and `tools/list` answer without credentials, so MCP directories and health checks can read the full tool schemas. This is the URL published to the official MCP Registry as `dev.studio001/shopify-app-store-mcp`.
- Running a tool starts the Actor on **your** Apify account. Send your own token as `Authorization: Bearer <APIFY_TOKEN>`; the endpoint relays it to `mcp.apify.com` for that call and stores nothing. `fetch-actor-details` also works without a token.
- Want Apify OAuth sign-in instead of a token? Use the pinned `mcp.apify.com` URL above.
- The endpoint is the small Cloudflare Worker in [`src/`](./src). `npm test` runs its checks, and `npm run sync-tools` refreshes the tool snapshot from `mcp.apify.com` with your `APIFY_TOKEN`.
- [`bin/stdio.mjs`](./bin/stdio.mjs) serves the same handler over stdio for clients that launch a local process (`node bin/stdio.mjs`, Node 20+, no dependencies). Glama's build checks use it. Listing tools needs no token; set `APIFY_TOKEN` in its environment to run the Actor.

---

## Quick Setup (1-Click Copy)

Get an Apify API token from **Apify Console → Settings → API & Integrations** (or use Apify OAuth in Claude Desktop), then set `export APIFY_TOKEN="apify_api_..."`.

### Claude Code
```bash
claude mcp add --transport http shopify-app-store \
  "https://mcp.apify.com/?tools=fetch-actor-details,studio001/shopify-app-store-intel-api" \
  --header "Authorization: Bearer $APIFY_TOKEN"
```

### Cursor (`~/.cursor/mcp.json` or `.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "shopify-app-store": {
      "url": "https://mcp.apify.com/?tools=fetch-actor-details,studio001/shopify-app-store-intel-api",
      "headers": {
        "Authorization": "Bearer ${env:APIFY_TOKEN}"
      }
    }
  }
}
```

### VS Code (`.vscode/mcp.json`)
```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "apify-token",
      "description": "Apify API token (Console > Settings > API & Integrations)",
      "password": true
    }
  ],
  "servers": {
    "shopify-app-store": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=fetch-actor-details,studio001/shopify-app-store-intel-api",
      "headers": {
        "Authorization": "Bearer ${input:apify-token}"
      }
    }
  }
}
```

### Windsurf (`~/.codeium/windsurf/mcp_config.json`)
```json
{
  "mcpServers": {
    "shopify-app-store": {
      "serverUrl": "https://mcp.apify.com/?tools=fetch-actor-details,studio001/shopify-app-store-intel-api",
      "headers": {
        "Authorization": "Bearer ${env:APIFY_TOKEN}"
      }
    }
  }
}
```

### Claude Desktop (OAuth — No Token Needed)
Open **Settings → Connectors → Add custom connector** and paste:
```text
https://mcp.apify.com/?tools=fetch-actor-details,studio001/shopify-app-store-intel-api
```

---

## Example Prompts for Your AI Agent

- *"Search the Shopify App Store for `email marketing`, return the top 15 apps with their structured `pricingPlans`, `builtForShopify` badge status, rating, and review count."*
- *"Compare pricing tiers and recent 1–3 star merchant review pain points for `klaviyo-email-marketing`, `omnisend`, and `privy`."*
- *"Find Shopify apps in the `subscriptions` niche with `>= 4.5` stars that do NOT yet hold the `Built for Shopify` badge and list their developer URLs."*

---

## Honest Price Comparison (Audited Live)

Live Apify Store pricing comparison (audited continuously from the anonymous Store API at [studio001inc.github.io/studio001-agent-tools/#compare](https://studio001inc.github.io/studio001-agent-tools/#compare)):

| Scraper / API | Free Tier / 1K | Gold Tier / 1K | Start Fee | Scope & Honest Trade-off |
|---|---:|---:|---:|---|
| **[`studio001/shopify-app-store-intel-api`](https://apify.com/studio001/shopify-app-store-intel-api?fpr=fp2m8h)** | **$0.99** | **$0.75** | **$0.00005** | `256 MB` pure HTTP/2 SSR (`$0.00` proxy cost, 5.27s verified benchmark), structured `pricingPlans[]`, scoped `builtForShopify`, cross-target deduplication, reviews at `$0.60/$0.40 per 1K`, `$0` on 404/WAF blocks. Newer listing (`users30d` still growing). |
| `fatihtahta/shopify-app-store-scraper` | $1.99 | $1.49 | none | Higher per-app price (`$0.74–$1.00/1K` more) but more established (`12` 30d users, `5.0/5` rating). |
| `scrapewise/shopify-app-store-stats` | $2.00 | $1.70 | $0.005 | Higher on both tiers (`$2.00` Free, `$1.70` Gold) + `$0.005` start fee; more established (`25` 30d users). |
| `alwaysprimedev/shopify-app-store-scraper` | $50.00 | $2.50 | $0.00005 | Most established user base (`72` 30d users), built for delta-tracking, but steep `$50/1K` Free tier (`50x` higher than ours) and `$2.50/1K` Gold. |

> **Spend safety:** Every run supports `maxTotalChargeUsd` so an AI agent loop, VC niche scan, or scheduled competitor monitor can never exceed your budget.

---

## More Studio 001 MCP Tools & Workflows

- **All Studio 001 Actors in one MCP URL (E-Commerce + SaaS + B2B + Finance):** [`studio001inc/studio001-agent-tools`](https://github.com/studio001inc/studio001-agent-tools)
- **Live honest price comparison & interactive MCP config builder:** [studio001inc.github.io/studio001-agent-tools](https://studio001inc.github.io/studio001-agent-tools/)
- **Apify Storefront (Shopify App Store Actor):** [apify.com/studio001/shopify-app-store-intel-api](https://apify.com/studio001/shopify-app-store-intel-api?fpr=fp2m8h)
- **TikTok Shop US MCP Server:** [`studio001inc/tiktok-shop-us-mcp`](https://github.com/studio001inc/tiktok-shop-us-mcp)
- **Olive Young K-Beauty MCP Server:** [`studio001inc/oliveyoung-kbeauty-mcp`](https://github.com/studio001inc/oliveyoung-kbeauty-mcp)
- **Coupang Korea MCP Server:** [`studio001inc/coupang-korea-mcp`](https://github.com/studio001inc/coupang-korea-mcp)
- **n8n templates, Clay recipes & Python examples:** [`studio001inc/studio001-apify-clients`](https://github.com/studio001inc/studio001-apify-clients)

## License

MIT — see [LICENSE](./LICENSE).
