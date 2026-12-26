# tech.takanakahiko.me

[![Netlify Status](https://api.netlify.com/api/v1/badges/7fe601e4-6e37-4b73-abce-74a0b01c758d/deploy-status)](https://app.netlify.com/sites/tech-takanakahiko-me/deploys)

## contribution

- 日本語歓迎
- English is okay

## build / develop

See package.json

## deploy (Cloudflare Workers)

- 設定は `wrangler.jsonc`
- ビルドコマンド: 不要（`wrangler deploy` が `wrangler.jsonc` の `build.command` を実行する）
- デプロイコマンド: `npx wrangler deploy`
