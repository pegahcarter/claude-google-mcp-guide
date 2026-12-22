# Connect Claude to Gmail, Google Tasks, Calendar and Drive (MCP setup guide)

Set up Google's remote MCP servers as Claude custom connectors, with your own Google Cloud project and OAuth client.

**[Open the guide](https://pegahcarter.github.io/claude-google-mcp-guide/)**: pick your services and copy the APIs, scopes and server URLs.

## Do you need it?

Claude has [built-in connectors](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) for some Google services, where you just sign in. Use your own project for Google Tasks, Chat or Contacts, or when a built-in connector does not do enough.

## Google MCP server URLs

| Service | MCP server URL | Built into Claude? |
| --- | --- | --- |
| Gmail | `https://gmailmcp.googleapis.com/mcp/v1` | Yes |
| Drive | `https://drivemcp.googleapis.com/mcp/v1` | Yes |
| Docs | `https://docsmcp.googleapis.com/mcp/v1` | Yes |
| Sheets | `https://sheetsmcp.googleapis.com/mcp/v1` | Yes |
| Slides | `https://slidesmcp.googleapis.com/mcp/v1` | Yes |
| Calendar | `https://calendarmcp.googleapis.com/mcp/v1` | Yes |
| Chat | `https://chatmcp.googleapis.com/mcp/v1` | No |
| Tasks | `https://tasksmcp.googleapis.com/mcp/v1` | No |
| People (contacts) | `https://people.googleapis.com/mcp/v1` | No |

Source: [Google's setup guide](https://developers.google.com/workspace/guides/configure-mcp-servers).

## Develop

```bash
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm test` checks the generated setup values and `pnpm build` writes the site to `dist/`. Service URLs, API names and scopes live in `src/services.js`.

## Use it for your own app

1. Click **Use this template** (or fork) to create your own copy under your own GitHub account.
2. In your copy, set Settings > Pages > Source to **GitHub Actions**, then run the `pages` workflow.
3. Edit `src/App.jsx` and `public/privacy.html` so they describe your own app.

A Personal mode client needs no home page or privacy policy. For an External app, use your own `<username>.github.io/<repo>/` links on your Google Cloud Branding page and add `<username>.github.io` under Authorized domains.

Do not point your Google Cloud app at someone else's copy of these pages. Google expects the home page and privacy policy to belong to the app owner.

## License

[MIT](LICENSE)
