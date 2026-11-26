// HTML for each page, built from the household state. Every value that came
// from a form is escaped before it goes into the page.

import { CATEGORIES, HOUSEHOLD, PAST_MONTHS } from './data.js';
import { money, money0, pct, niceDate, fullDate, escapeHtml, categoryName, categoryColor } from './format.js';
import { donutChart, monthlyBars } from './charts.js';
import { totals, unpaidBills } from './state.js';

function budgetBar(state, cat, showNote) {
  const t = totals(state);
  const spent = t.byCategory[cat.id] || 0;
  const planned = state.budgets[cat.id] || 0;
  const ratio = planned > 0 ? spent / planned : 0;
  const cls = ratio >= 1 ? 'over' : ratio >= 0.85 ? 'near' : '';
  const note = showNote
    ? `<div class="bar-note">${ratio >= 1 ? 'Over budget — ' + money(spent - planned) + ' more than planned.' : ratio >= 0.85 ? 'Nearly there — ' + money(planned - spent) + ' left for the month.' : money(planned - spent) + ' left for the month.'}</div>`
    : '';
  return `<div class="bar-row">
    <div class="bar-head"><strong>${escapeHtml(cat.name)}</strong><span>${money(spent)} of ${money(planned)}</span></div>
    <div class="bar-track"><div class="bar-fill ${cls}" style="width:${Math.min(ratio * 100, 100).toFixed(1)}%"></div></div>
    ${note}
  </div>`;
}

function txRow(state, tx) {
  return `<tr class="${tx.type}">
    <td>${niceDate(tx.date)}</td>
    <td>${escapeHtml(tx.desc)}</td>
    <td><span class="tag">${escapeHtml(categoryName(CATEGORIES, tx.category))}</span></td>
    <td class="num">${tx.type === 'income' ? '+' : '−'}${money(tx.amount)}</td>
    <td class="num"><button class="btn-ghost btn-small" type="button" data-delete-tx="${escapeHtml(tx.id)}">Delete</button></td>
  </tr>`;
}

export function dashboard(state) {
  const t = totals(state);
  const recent = state.transactions.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 8);
  const unpaid = unpaidBills(state);
  const dueSoon = unpaid.reduce((s, b) => s + b.amount, 0);
  const segments = CATEGORIES.filter((c) => c.id !== 'savings' && (t.byCategory[c.id] || 0) > 0)
    .map((c) => ({ label: c.name, value: t.byCategory[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value);
  const topCats = CATEGORIES.filter((c) => c.id !== 'savings').slice(0, 5);
  return `
  <div class="page-head">
    <h1>${escapeHtml(HOUSEHOLD.name)} — ${escapeHtml(HOUSEHOLD.month)}</h1>
    <p>${escapeHtml(HOUSEHOLD.members)}. Four people, one shared pot: this page is the whole month at a glance.</p>
  </div>
  ${t.left < 0 ? '<div class="notice warn">Spending is ahead of income this month — see the <a href="#/budgets">budgets</a> for where to pull back.</div>' : `<div class="notice">On track: ${money(t.left)} is still unspent from November's income, and the $900 savings transfer already went out on 1 November.</div>`}
  <div class="grid grid-4">
    <div class="stat"><div class="label">Income</div><div class="value">${money(t.income)}</div><div class="sub">Salaries, freelance &amp; refund</div></div>
    <div class="stat"><div class="label">Spent</div><div class="value">${money(t.spent)}</div><div class="sub">Including $900 moved to savings</div></div>
    <div class="stat good"><div class="label">Left to spend</div><div class="value">${money(t.left)}</div><div class="sub">${pct(t.left / t.income)} of income still free</div></div>
    <div class="stat ${unpaid.length ? 'warn' : 'good'}"><div class="label">Bills still to pay</div><div class="value">${money(dueSoon)}</div><div class="sub">${unpaid.length} bills due in December</div></div>
  </div>
  <div class="grid grid-2" style="margin-top:16px">
    <section class="card">
      <h2>Where the money went</h2>
      ${donutChart(segments)}
      <p class="small muted" style="margin-top:12px">Housing is the biggest slice, as always — rent alone is ${pct((t.byCategory.housing || 0) / t.spent)} of November spending.</p>
    </section>
    <section class="card">
      <h2>Budgets at a glance</h2>
      ${topCats.map((c) => budgetBar(state, c, false)).join('')}
      <p style="margin-top:14px"><a href="#/budgets">See all budgets &amp; edit amounts →</a></p>
    </section>
    <section class="card">
      <h2>Recent spending</h2>
      <table>
        <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
        <tbody>${recent.map((tx) => txRow(state, tx)).join('')}</tbody>
      </table>
      <p style="margin-top:14px"><a href="#/transactions">All ${state.transactions.length} transactions →</a></p>
    </section>
    <section class="card">
      <h2>Savings goals</h2>
      ${state.goals.map((g) => {
        const ratio = g.saved / g.target;
        return `<div class="goal">
          <div class="bar-head"><strong>${escapeHtml(g.name)}</strong><span>${money(g.saved)} of ${money(g.target)}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(ratio * 100, 100).toFixed(1)}%"></div></div>
          <div class="bar-note">${pct(ratio)} — ${money(g.target - g.saved)} to go.</div>
        </div>`;
      }).join('')}
      <p><a href="#/goals">Add money to a goal →</a></p>
    </section>
  </div>
  <div class="callout" style="margin-top:16px">
    <h2>This month in one line</h2>
    <p>Groceries are the best-behaved category — <strong>${money(t.byCategory.groceries || 0)} of ${money(state.budgets.groceries)}</strong> with four days left — while dining out is already at <strong>${pct((t.byCategory.dining || 0) / state.budgets.dining)}</strong> of its budget. One more takeaway fits; two would not.</p>
  </div>`;
}

export function transactionsPage(state, filter) {
  const q = (filter.q || '').toLowerCase();
  const cat = filter.category || 'all';
  let list = state.transactions.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  if (cat !== 'all') list = list.filter((t) => t.category === cat);
  if (q) list = list.filter((t) => t.desc.toLowerCase().includes(q));
  const shownSpent = list.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const shownIncome = list.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const options = ['all', ...CATEGORIES.map((c) => c.id), 'income']
    .map((id) => `<option value="${id}"${id === cat ? ' selected' : ''}>${id === 'all' ? 'All categories' : id === 'income' ? 'Income' : escapeHtml(categoryName(CATEGORIES, id))}</option>`).join('');
  const catOptions = CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
  return `
  <div class="page-head">
    <h1>Transactions</h1>
    <p>Every dollar in and out in November 2026 — ${state.transactions.length} records. Add your own below; it updates the dashboard, budgets and reports at once.</p>
  </div>
  <div class="grid grid-2">
    <section class="card">
      <h2>Add a transaction</h2>
      <form id="add-tx-form">
        <label for="tx-date">Date</label>
        <input id="tx-date" name="date" type="date" value="2026-11-26" required>
        <label for="tx-desc">Description</label>
        <input id="tx-desc" name="desc" type="text" placeholder="e.g. GreenMart weekly shop" maxlength="80" required>
        <div class="form-row">
          <div><label for="tx-category">Category</label><select id="tx-category" name="category">${catOptions}</select></div>
          <div><label for="tx-type">Type</label><select id="tx-type" name="type"><option value="expense">Spending</option><option value="income">Income</option></select></div>
        </div>
        <label for="tx-amount">Amount ($)</label>
        <input id="tx-amount" name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required>
        <p style="margin-top:14px"><button class="btn" type="submit">Add transaction</button></p>
      </form>
    </section>
    <section class="card">
      <h2>Find a transaction</h2>
      <form id="filter-form">
        <label for="filter-q">Search</label>
        <input id="filter-q" name="q" type="search" placeholder="Search descriptions…" value="${escapeHtml(filter.q || '')}">
        <label for="filter-cat">Category</label>
        <select id="filter-cat" name="category">${options}</select>
        <p style="margin-top:14px"><button class="btn btn-amber" type="submit">Apply filter</button>
        <button class="btn-ghost" type="button" id="clear-filter">Clear</button></p>
      </form>
      <p class="muted">Showing ${list.length} of ${state.transactions.length} records — ${money(shownSpent)} spent, ${money(shownIncome)} in.</p>
    </section>
  </div>
  <section class="card" style="margin-top:16px">
    <h2>All transactions</h2>
    ${list.length ? `<table>
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${list.map((tx) => txRow(state, tx)).join('')}</tbody>
    </table>` : '<p>No transactions match that filter. <button class="link-button" id="clear-filter-2" type="button">Clear the filter</button></p>'}
  </section>`;
}

export function budgetsPage(state) {
  const t = totals(state);
  const rows = CATEGORIES.map((c) => {
    const spent = t.byCategory[c.id] || 0;
    return `<div class="card">
      <h3>${escapeHtml(c.name)}</h3>
      ${budgetBar(state, c, true)}
      <form class="budget-form" data-category="${c.id}">
        <label for="budget-${c.id}">Monthly budget ($)</label>
        <input id="budget-${c.id}" name="amount" type="number" min="0" step="1" value="${state.budgets[c.id] || 0}" required>
        <p style="margin-top:10px"><button class="btn btn-small" type="submit">Save budget</button></p>
      </form>
    </div>`;
  }).join('');
  return `
  <div class="page-head">
    <h1>Budgets</h1>
    <p>Planned spending for November: <strong>${money(t.planned)}</strong> of ${money(t.income)} income, leaving a ${money(t.income - t.planned)} buffer. Change any amount and the bars update immediately.</p>
  </div>
  <div class="notice">Groceries have ${money(state.budgets.groceries - (t.byCategory.groceries || 0))} left and dining out ${money(state.budgets.dining - (t.byCategory.dining || 0))} — the two categories most likely to run over before the 30th.</div>
  <div class="grid grid-2">${rows}</div>`;
}

export function billsPage(state) {
  const unpaid = unpaidBills(state);
  const dueTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const rows = state.bills.map((b) => `<div class="bill">
    <div class="grow"><strong>${escapeHtml(b.name)}</strong><br><span class="muted small">Due ${fullDate(b.due)} · ${escapeHtml(b.note)}</span></div>
    <span class="amount">${money(b.amount)}</span>
    <span class="pill ${b.paid ? 'paid' : 'due'}">${b.paid ? 'Paid' : 'Due'}</span>
    <button class="btn-ghost btn-small" type="button" data-bill="${escapeHtml(b.id)}" data-paid="${b.paid ? '0' : '1'}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button>
  </div>`).join('');
  return `
  <div class="page-head">
    <h1>Bills</h1>
    <p>Recurring household bills. ${unpaid.length} still to pay in December, totalling <strong>${money(dueTotal)}</strong> — rent is already handled by auto-pay.</p>
  </div>
  <section class="card">
    <h2>December bills</h2>
    ${rows}
  </section>
  <section class="card" style="margin-top:16px">
    <h2>How the household stays ahead</h2>
    <p>Rent and the savings transfer leave on the 1st, before anything else can claim the money. Every other bill is set to auto-pay three days before its due date, and the calendar reminder goes to both Ana and Marco — so a bill is never missed because one person is busy.</p>
  </section>`;
}

export function goalsPage(state) {
  const cards = state.goals.map((g) => {
    const ratio = g.saved / g.target;
    return `<div class="card">
      <h3>${escapeHtml(g.name)}</h3>
      <p class="muted">${escapeHtml(g.note)}</p>
      <div class="bar-head"><strong>${money(g.saved)} saved</strong><span>Target ${money(g.target)}</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.min(ratio * 100, 100).toFixed(1)}%"></div></div>
      <div class="bar-note">${pct(ratio)} complete — ${money(Math.max(g.target - g.saved, 0))} to go.</div>
      <form class="goal-form" data-goal="${g.id}">
        <label for="goal-${g.id}">Add money ($)</label>
        <input id="goal-${g.id}" name="amount" type="number" min="1" step="1" placeholder="50" required>
        <p style="margin-top:10px"><button class="btn btn-small" type="submit">Add to goal</button></p>
      </form>
    </div>`;
  }).join('');
  return `
  <div class="page-head">
    <h1>Savings goals</h1>
    <p>Three things the household is saving for, with real balances. Add money to any goal — the bar moves and the new balance is kept in this browser.</p>
  </div>
  <div class="grid grid-2">${cards}</div>
  <section class="card" style="margin-top:16px">
    <h2>Start a new goal</h2>
    <form id="add-goal-form">
      <div class="form-row">
        <div><label for="goal-name">Goal name</label><input id="goal-name" name="name" type="text" placeholder="e.g. New bikes for the kids" maxlength="60" required></div>
        <div><label for="goal-target">Target amount ($)</label><input id="goal-target" name="target" type="number" min="1" step="1" placeholder="500" required></div>
      </div>
      <p style="margin-top:14px"><button class="btn" type="submit">Create goal</button></p>
    </form>
  </section>`;
}

export function reportsPage(state) {
  const t = totals(state);
  const months = [...PAST_MONTHS, { month: 'Nov', income: Math.round(t.income), spent: Math.round(t.spent) }];
  const sorted = CATEGORIES.filter((c) => (t.byCategory[c.id] || 0) > 0)
    .map((c) => ({ ...c, spent: t.byCategory[c.id] }))
    .sort((a, b) => b.spent - a.spent);
  const needs = ['housing', 'utilities', 'groceries', 'transport', 'health', 'kids']
    .reduce((s, id) => s + (t.byCategory[id] || 0), 0);
  const wants = ['dining', 'entertainment', 'clothing']
    .reduce((s, id) => s + (t.byCategory[id] || 0), 0);
  const saved = t.byCategory.savings || 0;
  const rows = sorted.map((c) => `<tr>
    <td><span class="tag" style="background:${c.color}22;color:${c.color}">${escapeHtml(c.name)}</span></td>
    <td class="num">${money(c.spent)}</td>
    <td class="num">${pct(c.spent / t.spent)}</td>
    <td class="num">${money(state.budgets[c.id] || 0)}</td>
    <td class="num">${money((state.budgets[c.id] || 0) - c.spent)}</td>
  </tr>`).join('');
  return `
  <div class="page-head">
    <h1>Reports — November 2026</h1>
    <p>Six months of income against spending, every category ranked, and the 50-30-20 check. All figures come from the same transactions as the dashboard.</p>
  </div>
  <div class="grid grid-2">
    <section class="card">
      <h2>Income vs spending, Jun – Nov</h2>
      ${monthlyBars(months)}
      <p class="small muted" style="margin-top:12px">November is the tightest month since August: spending rose with the pantry stock-up and the concert tickets, while income held steady.</p>
    </section>
    <section class="card">
      <h2>The 50-30-20 check</h2>
      <p>Needs, wants and savings as a share of November's ${money(t.income)} income — the classic rule is 50% needs, 30% wants, 20% savings.</p>
      <div class="bar-row"><div class="bar-head"><strong>Needs — housing, bills, food, transport, health, kids</strong><span>${money(needs)} · ${pct(needs / t.income)}</span></div><div class="bar-track"><div class="bar-fill" style="width:${Math.min((needs / t.income) * 100, 100).toFixed(1)}%"></div></div></div>
      <div class="bar-row"><div class="bar-head"><strong>Wants — dining out, fun, clothes</strong><span>${money(wants)} · ${pct(wants / t.income)}</span></div><div class="bar-track"><div class="bar-fill" style="width:${Math.min((wants / t.income) * 100, 100).toFixed(1)}%"></div></div></div>
      <div class="bar-row"><div class="bar-head"><strong>Savings</strong><span>${money(saved)} · ${pct(saved / t.income)}</span></div><div class="bar-track"><div class="bar-fill" style="width:${Math.min((saved / t.income) * 100, 100).toFixed(1)}%"></div></div></div>
      <form id="rule-form">
        <label for="rule-income">Try it with a different monthly income ($)</label>
        <input id="rule-income" name="income" type="number" min="1" value="${Math.round(t.income)}">
        <p style="margin-top:10px"><button class="btn btn-small" type="submit">Recalculate 50-30-20</button></p>
      </form>
      <p id="rule-result" class="small" aria-live="polite"></p>
    </section>
  </div>
  <section class="card" style="margin-top:16px">
    <h2>Spending by category</h2>
    <table>
      <thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th><th class="num">Budgeted</th><th class="num">Left</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>
  <section class="card" style="margin-top:16px">
    <h2>What November teaches</h2>
    <p><strong>Biggest cost: ${escapeHtml(sorted[0].name)} at ${money(sorted[0].spent)}.</strong> Rent is fixed, so the lever is elsewhere: groceries came in ${money(state.budgets.groceries - (t.byCategory.groceries || 0))} under budget thanks to the bulk pantry shop on 19 November.</p>
    <p><strong>Small leaks add up.</strong> Coffee, lunches and takeaways total ${money(wants)} — only ${pct(wants / t.income)} of income, but cutting one takeaway a week would free about $170 a month for the holiday fund.</p>
    <p><strong>The buffer works.</strong> Income minus spending leaves ${money(t.left)} unspent with four days of the month left — enough to cover the electric bill estimate and still add to the emergency fund.</p>
  </section>`;
}

export function missingPage() {
  return `<div class="page-head"><h1>Page not found</h1>
  <p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p></div>`;
}
