# nine-seconds-before-the-deadline

[![make.fun bounty](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/a5044673838-gif/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/a5044673838-gif/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 12-second video about the final seconds before a make.fun bounty
closes: a countdown ticks 10 to 1 while entries keep landing, the board
settles, and at nine seconds the lock falls. What was at stake: $100 in
USDC, split across the top 50. The video ends on make.fun's referral end
card with my referral code typed in.

## The post

Posted on X as a native 12-second video on 2026-11-30 19:45 CST:

https://x.com/ibx1112599/status/2127368299554226226

The video file is `final.mp4` (1920x1080, 60 fps). It was rendered with
ffmpeg from generated visuals only — no downloaded footage. The render
recipe `make-video.sh` was run locally during the build, and the
rendered `final.mp4` is posted natively on X at the post URL above.

## The video

`final.mp4`, 12 seconds, 1920x1080, 60 fps, rendered with ffmpeg from
generated visuals only (render recipe `make-video.sh`, run locally during the build):

- 0.0–9.0 s: a giant JetBrains Mono countdown ticks 10 down to 1, one
  number a second, over a dark ink background. Below it, the stakes
  cycle in plain words: "$100 IN USDC" on the line, "TOP 50 SPLIT IT",
  "ENTRIES STILL LANDING", "LAST ONE IN - THEN THE LOCK". A magenta
  progress bar drains across the bottom as the seconds run out. The
  make.fun brand badge sits top-left from the first frame.
- 9.0–9.5 s: the countdown gives way to "LOCKED." in magenta — the
  board has settled and the last entry is in.
- 9.5–12.0 s: make.fun's 16:9 referral end card washes over the video
  (blur 28 px, saturation 0.35, easing in over 0.8 s) and my referral
  code `jhv8av96` is typed into its field in JetBrains Mono Bold, ink
  #191419, exactly as the press kit instructs.

No downloaded footage, no stock video, no fabricated entry numbers:
the "last entry" is the moment the board locks, not an invented ID.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `POST.json` — the address of the X post carrying the video —
into the output directory. The video is posted on X as a native
12-second video: https://x.com/ibx1112599/status/2127368299554226226
(posted 2026-11-30 19:45 CST), and `POST.json` holds that live post URL.
