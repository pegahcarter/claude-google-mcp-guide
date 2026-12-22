# Google MCP setup guide (template)

A React guide and privacy page for connecting Claude to Google services (Gmail, Drive, Calendar, Tasks and more) with your own Google Cloud project.

You only need your own project when Claude's built-in connectors do not cover what you want. Calendar questions work with the built-in connector; adding a to-do to Google Tasks needs a project.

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
