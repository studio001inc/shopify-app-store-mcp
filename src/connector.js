// Connector identity and the Apify tools this endpoint mirrors.
export const CONNECTOR = {
  name: "shopify-app-store-mcp",
  registryName: "dev.studio001/shopify-app-store-mcp",
  title: "Shopify App Store MCP (Studio 001)",
  version: "1.1.0",
  description: "Shopify App Store search, app pricing plans, Built for Shopify badges and merchant reviews.",
  repository: "https://github.com/studio001inc/shopify-app-store-mcp",
  upstreamTools: "fetch-actor-details,studio001/shopify-app-store-intel-api",
  actors: ["studio001/shopify-app-store-intel-api"],
};
