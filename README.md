# Tiny RLE

[![Bounty](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![Rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Riodisyaaa/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![Reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Riodisyaaa/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

Run-length encoder in Node.js 22, golfed for smallest compressed size. It reads `/input/<id>.in`, encodes each line's maximal runs as `<count><letter>`, and writes `/output/<id>.out`. One regex pass per line, linear time, no run ever split or carried across lines.

Example: `AAABBC` -> `3A2B1C`, `ZZZZZ` -> `5Z`, `ABBBAA` -> `1A3B2A`.

[Bounty](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
