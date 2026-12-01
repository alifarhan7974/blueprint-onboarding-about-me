# Farhan's About Me Page

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

## Live GitHub activity

The page displays public-repository and follower counts plus a rolling past-year contribution total. To enable it locally:

1. Create a fine-grained GitHub personal access token. It needs no repository permissions for this public-profile query.
2. Copy `.env.example` to `.env` and replace the placeholder value with the token.
3. Restart `npm run dev`.

`GITHUB_TOKEN` is read only by the local Vite server and is never sent to the browser. Do not rename it to `VITE_GITHUB_TOKEN`, because Vite exposes variables with that prefix to client-side code.
