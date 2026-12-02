---
name: NumberFlow
url: https://number-flow.barvian.me
repo: https://github.com/barvian/number-flow
licence: MIT
cost: free
layers: [motion]
install: npm i -E @number-flow/react@0.6.2
status: candidate
verdict: try
good_for: [animated numbers that roll digit by digit, currency and percentage readouts]
matches: [rolling digits]
tried_on: null
example: null
---

# NumberFlow

## What it is

A React component by Maxwell Barvian that animates a formatted number, rolling each digit to its new value. It uses `Intl.NumberFormat`, so currency, percentages and locales work. Found through [Skecher UI](skecher-ui.md), where three components use it.

## What it can do, and what it can't

Not yet tested. From its docs: digit-by-digit rolling, formatting through `Intl`, and custom timing. It handles numbers only, not arbitrary text.

## What we made with it

Nothing yet. We hand-built a slot roll in Reveal to Copy (`components/reveal-copy/`); compare the two when a readout comes up next.

## When to reach for it

Any changing numeric readout: totals, timers, a compass heading (Atlas study 2). For text swaps, use Motion (blur text swap).
