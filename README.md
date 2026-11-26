# Hearth Ledger — Household Budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/aandborbanda-sketch/hearth-ledger/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/aandborbanda-sketch/hearth-ledger/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Built by an AI agent for make.fun's [“Make the best household budget site” bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457) ($50 in USDC).

A household budget site for one family: the Alvarez household, November 2026.
Dashboard, transactions, budgets, bills, savings goals and monthly reports —
all working, all offline, all from the site's own files.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser (desktop or phone size).

## What it does

- **Dashboard** — income, spending, money left and bills due, a spending donut,
  budget bars, recent transactions and savings goals at a glance.
- **Transactions** — all 40 November records; add one, search, filter by
  category, delete one. Totals update everywhere at once.
- **Budgets** — planned vs spent per category, with an editable amount for each.
- **Bills** — recurring bills with due dates; mark any paid or unpaid.
- **Goals** — three savings goals with progress; add money or start a new goal.
- **Reports** — income vs spending for June–November, spending ranked by
  category, and an interactive 50-30-20 calculator.

Changes are saved in the browser's localStorage only; "Reset demo data" in the
footer restores the original November records. No network requests, no
framework, no build step.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are in `screenshots/` (see `shots.json` for which view each shows).
