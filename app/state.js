// Household state: the seed data from data.js, plus the user's own changes
// kept in this browser's localStorage. Nothing leaves the device.

import { TRANSACTIONS, BUDGETS, BILLS, GOALS } from './data.js';

const KEY = 'hearth-ledger-v1';

function loadStored() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStored(patch) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...loadStored(), ...patch }));
  } catch {
    // Private mode or full storage: the site still works for this visit.
  }
}

export function getState() {
  const stored = loadStored();
  return {
    transactions: stored.transactions || TRANSACTIONS.slice(),
    budgets: { ...BUDGETS, ...(stored.budgets || {}) },
    bills: stored.bills || BILLS.map((b) => ({ ...b })),
    goals: stored.goals || GOALS.map((g) => ({ ...g })),
  };
}

export function addTransaction(tx) {
  const state = getState();
  const item = { id: 'u' + Date.now().toString(36), ...tx };
  state.transactions.push(item);
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
  saveStored({ transactions: state.transactions });
  return item;
}

export function deleteTransaction(id) {
  const state = getState();
  saveStored({ transactions: state.transactions.filter((t) => t.id !== id) });
}

export function setBudget(category, amount) {
  const state = getState();
  state.budgets[category] = amount;
  saveStored({ budgets: state.budgets });
}

export function setBillPaid(id, paid) {
  const state = getState();
  saveStored({ bills: state.bills.map((b) => (b.id === id ? { ...b, paid } : b)) });
}

export function addToGoal(id, amount) {
  const state = getState();
  saveStored({ goals: state.goals.map((g) => (g.id === id ? { ...g, saved: g.saved + amount } : g)) });
}

export function addGoal(name, target) {
  const state = getState();
  const goal = { id: 'g' + Date.now().toString(36), name, saved: 0, target, note: 'Added by the household.' };
  state.goals.push(goal);
  saveStored({ goals: state.goals });
  return goal;
}

export function resetAll() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}

// Derived figures, computed from the transactions every time so the pages
// can never disagree with each other.
export function totals(state) {
  let income = 0;
  let spent = 0;
  const byCategory = {};
  for (const tx of state.transactions) {
    if (tx.type === 'income') {
      income += tx.amount;
    } else {
      spent += tx.amount;
      byCategory[tx.category] = (byCategory[tx.category] || 0) + tx.amount;
    }
  }
  const planned = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  return { income, spent, left: income - spent, byCategory, planned };
}

export function unpaidBills(state) {
  return state.bills.filter((b) => !b.paid);
}
