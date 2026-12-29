# Housie Host

> A free Tambola host in the browser, with valid tickets, a voice caller and a claim checker.

Running a family or office Housie game usually means printing tickets, finding a caller, and arguing about whether a claim is valid. Housie Host does all three on one phone, with no sign-up.

🚀 **Live Interactive Demo:** [Launch App](https://housie.productbyronee.me)
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![Housie Host home screen with a dice, numbered balls 7, 42 and 90, a sample Tambola ticket, and the line, generate valid Tambola tickets, call numbers with voice, and settle every Full House claim in one tap](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Who it is for

Anyone hosting a Tambola or Housie game for family, friends or an office party, especially on a phone with no printer or caller to hand.

## What it does

- **Valid tickets:** generate Tambola tickets for up to 30 players, ready to print in one tap.
- **Number drum:** stir the balls in the animated drum, then call the next number.
- **Voice caller:** hear each number called aloud, with an auto-call option.
- **Self-marking board:** called numbers are marked on the board as the game goes.
- **Claim checker:** check claims from Early Five to Full House against the numbers called so far.
- **Share the party:** send the invite on WhatsApp or copy the invite text for your group.

## What to try first

1. Set the player count and generate tickets, then print them or share them with players.
2. Stir the drum and call a few numbers with the voice caller on.
3. Select a ticket and check a claim to see the checker settle it.

## Status

Free, no sign-up and no payments. Tickets and calls stay in your browser. Prizes are up to the host, this is a free family and office game host, not gambling, and no money is collected here.

## Run locally

```bash
npm test
npm start
```

Then open the printed URL. Core logic lives in `src/logic.js`, with the interface in `src/app.js`.

## Tech stack

Vanilla JavaScript and CSS, with a small animated scene for the drum. No account is needed to play.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) before opening an issue or pull request, and run `npm test` before submitting. Never commit secrets or personal information.

## Licence

The [LICENSE](LICENSE) file contains MIT License text, copyright Ronee Medhi. GitHub currently reports the licence as NOASSERTION, so read the file itself for the exact wording.
