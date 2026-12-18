# Word Snake — Product

A voice memory game on Pollinations realtime voice. The snake (a realtime model acting as game master) speaks a list of words; the player repeats it back by voice; the snake judges each round and adds one word. Round N carries N words (three at the start). Fail = the snake bites: game over, survived count recorded.

- **Quest:** pollinations/pollinations #22483 ($10, multi-winner) — must use realtime voice (speech in/out, one WebSocket, SDK), BYOP sign-in, hosted on Pollinations Sites.
- **Audience:** casual catalog visitors on desktop and phone; they arrive curious, must understand the game in one glance and start playing in one click. Many play muted or in public — the screen must carry the game state alone.
- **Success:** press orb → hear the snake → repeat → see the verdict → try to beat your best. All of it readable without sound.
- **Billing:** the player's own balance via Pollinations sign-in ($1/1 day consent). No keys pasted.
- **Hosts:** https://word-snake.pollinations.app (Sites), repo rizalaslams/word-snake, single static page + SDK bundle.

Mode: **Experience** — the game is the artifact; the interface recedes to a marquee around it.
