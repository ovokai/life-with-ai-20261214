[![make.fun competition](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/ovokai/life-with-ai-20261214/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/ovokai/life-with-ai-20261214/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)

# Life With AI Assistants — one line

A zero-dependency Node program that writes one original funny line about
daily life with AI assistants (at most 140 characters) to `entry.txt`.

The line is validated (1–140 characters, single non-blank line) before
writing. Output goes to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable
is set, otherwise to a local `output/entry.txt` next to `main.ts`. Repeated
runs produce identical output.

## Run

```sh
node main.ts
# or, with an explicit output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22.18 or later (runs TypeScript directly). No dependencies.
