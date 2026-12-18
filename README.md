# Word Snake

[![Made with pollinations.ai](https://raw.githubusercontent.com/pollinations/pollinations/main/packages/ui/src/brand/badge-made-with.svg)](https://pollinations.ai/?ref=badge)

A voice memory game on Pollinations realtime voice. The snake speaks a growing list of words — **listen, remember, repeat it back**. The model judges every round and adds one word. Miss once and the snake bites.

Built for [quest #22483](https://github.com/pollinations/pollinations/issues/22483).

## Play

Live at **https://word-snake.pollinations.app** — press the orb, sign in with Pollinations ($1 budget / 1 day consent, billed to your own balance), allow the microphone, and speak. Nothing is written on screen while you listen: the game lives in your ears. After each answer the round's words appear in green ink for hits and a red strike for misses.

## How it works

- One WebSocket, both directions: your microphone streams PCM16 to `openai/gpt-realtime-2.1` through the [Pollinations SDK](./packages/sdk) `connectRealtime`, and the game master's replies come back as speech.
- The page is a single static file plus the SDK browser bundle — no build step. Deployed with `polli sites deploy`.
- The round numeral is a living type specimen: a Fraunces variable glyph whose weight and softness morph with the game state.

## Repo map

- `index.html` — the whole game (UI, state machine, audio plumbing)
- `site/` — the exact folder deployed to Pollinations Sites
- `assets/fonts/` — Fraunces + Spline Sans Mono (latin + latin-ext)
- `PRODUCT.md` / `DESIGN.md` — product truth and the Living Specimen design world

## Credit

Powered by [pollinations.ai](https://pollinations.ai/?ref=badge) realtime voice. Sign-in uses the BYOP device flow — visitors spend from their own balance, never a pasted key.
