# Housie Host — Tambola Caller & Ticket Maker

🚀 **Live Interactive Demo:** [Launch App](https://housie.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

Free Tambola/Housie host: valid tickets, voice caller, claim checker. No sign-up, works offline in the browser.

**100% free. No payments, no sign-up.** Built locally for owner approval — not deployed.

## Run locally
```bash
npm test
npx --yes serve .
```
Open the printed URL. Core logic lives in `src/logic.js` (tested), UI in `src/app.js`.

## Admin account
Owner admin (full access, no payments/restrictions) is verified **server-side** by `functions/api/admin.js` against `ADMIN_EMAIL` / `ADMIN_SALT` / `ADMIN_PASSWORD_HASH` environment variables (see `.env.example`). No password is stored in code, files or this repo. Set the hash in Cloudflare Pages settings at deploy time; until then the admin panel reports "setup required".

## Privacy
Everything runs in the browser. No personal data is collected, uploaded or sold.

## Licence
MIT — see `LICENSE`.


## Examples

- Generate valid Tambola/Housie tickets for players before a game.
- Use the voice caller to call numbers during the game.
- Check a player's claim against the numbers called so far.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) before opening an issue or pull request. Questions and feature ideas belong in Discussions; bugs belong in Issues with steps to reproduce.
