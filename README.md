# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![make.fun](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/cryptocollectorid/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/cryptocollectorid/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

A deterministic program with no network and no dependencies that writes one funny line — at most 200 characters — to `/output/entry.txt`: the excuse your Wi-Fi gave for dropping, in the Wi-Fi's own voice.

> I didn't drop — your dad unplugged me to vacuum behind the TV, plugged me back into the lamp socket, then blamed Netflix for 'acting shy.'

That line is 138 characters. The program asserts the 200-character limit before writing, creates `/output` if needed, and falls back to `./output/entry.txt` if `/output` is not writable.

## Run it

```sh
node main.ts
```

Requires Node 22 or newer (which runs TypeScript natively). Output is written as UTF-8 to `/output/entry.txt`.

## License

MIT
