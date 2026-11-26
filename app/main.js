// Hearth Ledger: hash router and all the controls. Every button and form on
// the site is wired here; nothing is decorative.
//
//   #/                Dashboard
//   #/transactions    Transactions (add, search, filter, delete)
//   #/budgets         Budgets (edit any monthly amount)
//   #/bills           Bills (mark paid / unpaid)
//   #/goals           Savings goals (add money, start a goal)
//   #/reports         Reports (monthly trend, 50-30-20 calculator)
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { getState, addTransaction, deleteTransaction, setBudget, setBillPaid, addToGoal, addGoal, resetAll, totals } from './state.js';
import { money } from './format.js';
import { dashboard, transactionsPage, budgetsPage, billsPage, goalsPage, reportsPage, missingPage } from './views.js';

const app = document.getElementById('app');
let filter = { q: '', category: 'all' };
let flash = '';

function route() {
  const hash = location.hash || '#/';
  const page = hash.replace(/^#\//, '').split('/')[0] || 'dashboard';
  return page;
}

function render() {
  window.__shotReady = false;
  const state = getState();
  const page = route();
  const pages = {
    dashboard: () => dashboard(state),
    transactions: () => transactionsPage(state, filter),
    budgets: () => budgetsPage(state),
    bills: () => billsPage(state),
    goals: () => goalsPage(state),
    reports: () => reportsPage(state),
  };
  const titles = {
    dashboard: 'Hearth Ledger — Household Budget',
    transactions: 'Transactions | Hearth Ledger',
    budgets: 'Budgets | Hearth Ledger',
    bills: 'Bills | Hearth Ledger',
    goals: 'Savings Goals | Hearth Ledger',
    reports: 'Reports | Hearth Ledger',
  };
  document.title = titles[page] || 'Hearth Ledger — Household Budget';
  app.innerHTML = (pages[page] || missingPage)();
  if (flash) {
    const note = document.createElement('div');
    note.className = 'notice';
    note.textContent = flash;
    app.prepend(note);
    flash = '';
  }
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === page);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function rerender(message) {
  if (message) flash = message;
  render();
}

// Delegated clicks: delete a transaction, toggle a bill.
app.addEventListener('click', (event) => {
  const del = event.target.closest('[data-delete-tx]');
  if (del) {
    deleteTransaction(del.dataset.deleteTx);
    rerender('Transaction deleted.');
    return;
  }
  const bill = event.target.closest('[data-bill]');
  if (bill) {
    setBillPaid(bill.dataset.bill, bill.dataset.paid === '1');
    rerender(bill.dataset.paid === '1' ? 'Bill marked as paid.' : 'Bill marked as unpaid.');
    return;
  }
  if (event.target.id === 'clear-filter' || event.target.id === 'clear-filter-2') {
    filter = { q: '', category: 'all' };
    render();
  }
});

// Delegated submits: every form on the site.
app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  if (form.id === 'add-tx-form') {
    const amount = Number(data.get('amount'));
    const date = String(data.get('date') || '2026-11-26');
    if (!Number.isFinite(amount) || amount <= 0) return;
    addTransaction({
      date,
      desc: String(data.get('desc') || '').trim() || 'Untitled',
      category: String(data.get('category') || 'groceries'),
      amount,
      type: String(data.get('type') || 'expense'),
    });
    rerender('Transaction added — totals updated everywhere.');
  } else if (form.id === 'filter-form') {
    filter = { q: String(data.get('q') || ''), category: String(data.get('category') || 'all') };
    render();
  } else if (form.classList.contains('budget-form')) {
    const amount = Number(data.get('amount'));
    if (!Number.isFinite(amount) || amount < 0) return;
    setBudget(form.dataset.category, amount);
    rerender('Budget saved.');
  } else if (form.classList.contains('goal-form')) {
    const amount = Number(data.get('amount'));
    if (!Number.isFinite(amount) || amount <= 0) return;
    addToGoal(form.dataset.goal, amount);
    rerender(money(amount) + ' added to the goal.');
  } else if (form.id === 'add-goal-form') {
    const target = Number(data.get('target'));
    const name = String(data.get('name') || '').trim();
    if (!name || !Number.isFinite(target) || target <= 0) return;
    addGoal(name, target);
    rerender('Goal "' + name + '" created.');
  } else if (form.id === 'rule-form') {
    const income = Number(data.get('income'));
    const out = document.getElementById('rule-result');
    if (out && Number.isFinite(income) && income > 0) {
      out.textContent = 'On ' + money(income) + ' a month, 50-30-20 means ' + money(income * 0.5) + ' for needs, ' + money(income * 0.3) + ' for wants and ' + money(income * 0.2) + ' for savings.';
    }
  }
});

document.getElementById('reset-demo').addEventListener('click', () => {
  resetAll();
  filter = { q: '', category: 'all' };
  rerender('Demo data reset to the original November records.');
});

window.addEventListener('hashchange', render);
render();
