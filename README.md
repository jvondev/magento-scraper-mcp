# magento-scraper-mcp

MCP server for extracting Magento 2 and Adobe Commerce product catalogs and stock status via Apify.

- Actor page & pricing: [jvon/magento-scraper](https://apify.com/jvon/magento-scraper)
- Transport: Apify Standby HTTP with async run fallback

## Prerequisites

- Node.js 18+
- `APIFY_TOKEN` from [Apify](https://apify.com?fpr=jvon) (Console -> Settings -> Integrations)

## Installation (Claude Desktop, Cursor, Claude Code)

```json
{
  "mcpServers": {
    "magento-scraper-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "magento-scraper-mcp"
      ],
      "env": {
        "APIFY_TOKEN": "<YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

## Remote HTTP MCP Endpoint

Clients supporting remote Streamable HTTP MCP servers can connect directly without local Node execution:

- URL: `https://jvon--magento-scraper.apify.actor/mcp`
- Header: `Authorization: Bearer <YOUR_APIFY_TOKEN>`

## Tools

### `scrape_magento_catalog`

Extract Magento 2 and Adobe Commerce product catalogs, configurable SKUs, and stock status.

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `storeUrl` | `string` | Yes | - | Storefront URL or domain |
| `maxProducts` | `integer` | No | `25` | Maximum products to return |

## Multi-Platform Storefront Hub

If you need all 9 storefront catalog extractors in a single server, see [`ecom-mcp`](https://www.npmjs.com/package/ecom-mcp).

## License

MIT
