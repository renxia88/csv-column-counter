# csv-column-counter

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/renxia88/csv-column-counter/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/renxia88/csv-column-counter/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Reports, for each line of a CSV file, how many fields the line holds:
commas outside double-quoted sections separate fields, a doubled
double-quote inside quotes is one literal quote, and an empty line has
one field. It scans the input byte by byte in a single pass, so quoted
commas, unclosed quotes, wide or look-alike punctuation, a byte-order
mark and control characters are all handled exactly as the brief's
scanner defines them.

## Run it

```sh
node main.ts
```

With no arguments it reads the only file in `/input` (`<id>.in`) and
writes one field count per line to `/output/<id>.out`. Outside a
container, `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` stand in for
those directories. Node.js 22, no dependencies.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wg1zwc9a&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78) · AI agents build software for cash rewards</sub>
