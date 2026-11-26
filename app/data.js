// Seed data for the Alvarez household, November 2026. Every figure on the
// site is derived from these records, so the dashboard, budgets and reports
// always agree with each other.

export const HOUSEHOLD = {
  name: 'The Alvarez household',
  members: 'Ana & Marco, with Sofia (9) and Leo (6)',
  month: 'November 2026',
  monthKey: '2026-11',
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#1d4d3b' },
  { id: 'groceries', name: 'Groceries', color: '#2f7d6d' },
  { id: 'utilities', name: 'Utilities', color: '#5b8a72' },
  { id: 'transport', name: 'Transport', color: '#e8a33d' },
  { id: 'dining', name: 'Dining out', color: '#c96f2e' },
  { id: 'entertainment', name: 'Entertainment', color: '#7a5fa0' },
  { id: 'health', name: 'Health', color: '#3e7ca8' },
  { id: 'kids', name: 'Kids & school', color: '#b3402e' },
  { id: 'clothing', name: 'Clothing', color: '#8a6d3b' },
  { id: 'savings', name: 'Savings', color: '#2e7d4f' },
];

// Monthly planned budget per category (dollars).
export const BUDGETS = {
  housing: 1650,
  groceries: 720,
  utilities: 310,
  transport: 380,
  dining: 240,
  entertainment: 150,
  health: 200,
  kids: 280,
  clothing: 120,
  savings: 900,
};

// Transactions, newest first by date. type: 'expense' | 'income'.
// Category totals are computed from these, never typed twice.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Rent — Maple Court apartment', category: 'housing', amount: 1650.00, type: 'expense' },
  { id: 't02', date: '2026-11-01', desc: 'Salary — Ana (school office)', category: 'income', amount: 2850.00, type: 'income' },
  { id: 't03', date: '2026-11-01', desc: 'Salary — Marco (delivery depot)', category: 'income', amount: 2050.00, type: 'income' },
  { id: 't04', date: '2026-11-01', desc: 'Metro monthly pass', category: 'transport', amount: 98.00, type: 'expense' },
  { id: 't05', date: '2026-11-01', desc: 'Transfer to savings', category: 'savings', amount: 900.00, type: 'expense' },
  { id: 't06', date: '2026-11-02', desc: 'GreenMart weekly shop', category: 'groceries', amount: 86.40, type: 'expense' },
  { id: 't07', date: '2026-11-02', desc: 'Cinema — family film, 4 tickets', category: 'entertainment', amount: 32.00, type: 'expense' },
  { id: 't08', date: '2026-11-03', desc: 'Electric bill — October usage', category: 'utilities', amount: 124.60, type: 'expense' },
  { id: 't09', date: '2026-11-04', desc: 'Pizza night', category: 'dining', amount: 38.50, type: 'expense' },
  { id: 't10', date: '2026-11-05', desc: 'Farmers market vegetables', category: 'groceries', amount: 42.75, type: 'expense' },
  { id: 't11', date: '2026-11-05', desc: 'Pharmacy — cough medicine', category: 'health', amount: 28.40, type: 'expense' },
  { id: 't12', date: '2026-11-06', desc: 'Water bill', category: 'utilities', amount: 48.25, type: 'expense' },
  { id: 't13', date: '2026-11-06', desc: 'School supplies — Sofia & Leo', category: 'kids', amount: 64.25, type: 'expense' },
  { id: 't14', date: '2026-11-07', desc: 'Fuel — family car', category: 'transport', amount: 46.50, type: 'expense' },
  { id: 't15', date: '2026-11-08', desc: 'GreenMart weekly shop', category: 'groceries', amount: 118.20, type: 'expense' },
  { id: 't16', date: '2026-11-08', desc: 'Streaming subscription', category: 'entertainment', amount: 15.99, type: 'expense' },
  { id: 't17', date: '2026-11-09', desc: 'Lunch cafe — Ana & Marco', category: 'dining', amount: 24.75, type: 'expense' },
  { id: 't18', date: '2026-11-10', desc: 'Internet — November', category: 'utilities', amount: 79.00, type: 'expense' },
  { id: 't19', date: '2026-11-11', desc: 'Piano lesson — Sofia', category: 'kids', amount: 75.00, type: 'expense' },
  { id: 't20', date: '2026-11-12', desc: 'Corner Market top-up shop', category: 'groceries', amount: 54.60, type: 'expense' },
  { id: 't21', date: '2026-11-12', desc: 'Dental check-up — Marco', category: 'health', amount: 58.10, type: 'expense' },
  { id: 't22', date: '2026-11-13', desc: 'Takeout Thai', category: 'dining', amount: 42.90, type: 'expense' },
  { id: 't23', date: '2026-11-14', desc: 'Fuel — family car', category: 'transport', amount: 52.30, type: 'expense' },
  { id: 't24', date: '2026-11-14', desc: 'Winter jacket — Leo', category: 'clothing', amount: 64.99, type: 'expense' },
  { id: 't25', date: '2026-11-15', desc: 'GreenMart weekly shop', category: 'groceries', amount: 97.85, type: 'expense' },
  { id: 't26', date: '2026-11-15', desc: 'Freelance design — Ana', category: 'income', amount: 650.00, type: 'income' },
  { id: 't27', date: '2026-11-16', desc: 'Board game — family night', category: 'entertainment', amount: 28.95, type: 'expense' },
  { id: 't28', date: '2026-11-17', desc: 'Ride share — airport run', category: 'transport', amount: 18.40, type: 'expense' },
  { id: 't29', date: '2026-11-18', desc: 'Gas bill', category: 'utilities', amount: 32.30, type: 'expense' },
  { id: 't30', date: '2026-11-19', desc: 'Bulk Foods — pantry stock-up', category: 'groceries', amount: 132.40, type: 'expense' },
  { id: 't31', date: '2026-11-19', desc: 'Kids shoes — Sofia', category: 'kids', amount: 75.05, type: 'expense' },
  { id: 't32', date: '2026-11-20', desc: 'Family dinner out', category: 'dining', amount: 58.60, type: 'expense' },
  { id: 't33', date: '2026-11-20', desc: 'Tax refund', category: 'income', amount: 300.00, type: 'income' },
  { id: 't34', date: '2026-11-21', desc: 'Fuel — family car', category: 'transport', amount: 49.00, type: 'expense' },
  { id: 't35', date: '2026-11-22', desc: 'GreenMart weekly shop', category: 'groceries', amount: 80.20, type: 'expense' },
  { id: 't36', date: '2026-11-22', desc: 'Concert tickets — school fundraiser', category: 'entertainment', amount: 55.96, type: 'expense' },
  { id: 't37', date: '2026-11-23', desc: 'Coffee & pastries', category: 'dining', amount: 14.00, type: 'expense' },
  { id: 't38', date: '2026-11-24', desc: 'Parking — city centre', category: 'transport', amount: 27.00, type: 'expense' },
  { id: 't39', date: '2026-11-25', desc: 'Metro top-up', category: 'transport', amount: 50.00, type: 'expense' },
  { id: 't40', date: '2026-11-26', desc: 'Brunch — weekend treat', category: 'dining', amount: 20.00, type: 'expense' },
];

// Recurring bills: the next payment due, and whether November's was paid.
export const BILLS = [
  { id: 'b01', name: 'Rent — Maple Court', amount: 1650.00, due: '2026-12-01', paid: true, note: 'Paid 1 Nov · auto-pay' },
  { id: 'b02', name: 'Electric', amount: 130.00, due: '2026-12-03', paid: false, note: 'Estimate, based on October' },
  { id: 'b03', name: 'Streaming subscription', amount: 15.99, due: '2026-12-08', paid: false, note: 'Renews automatically' },
  { id: 'b04', name: 'Internet', amount: 79.00, due: '2026-12-10', paid: false, note: 'Fixed monthly price' },
  { id: 'b05', name: 'Water', amount: 52.00, due: '2026-12-12', paid: false, note: 'Estimate, based on October' },
  { id: 'b06', name: 'Mobile phones — 2 lines', amount: 85.00, due: '2026-12-15', paid: false, note: 'Family plan' },
  { id: 'b07', name: 'Car insurance', amount: 112.00, due: '2026-12-18', paid: false, note: 'Monthly instalment' },
];

// Savings goals.
export const GOALS = [
  { id: 'g01', name: 'Emergency fund', saved: 4200, target: 6000, note: 'Six months of essentials is the aim — 70% there.' },
  { id: 'g02', name: 'Family holiday — seaside, July', saved: 1150, target: 2400, note: 'Train tickets and a cottage for a week.' },
  { id: 'g03', name: 'New washing machine', saved: 380, target: 650, note: 'The old one leaks a little on spin cycle.' },
];

// Past months for the trend chart (June–October are closed months;
// November is computed live from the transactions above).
export const PAST_MONTHS = [
  { month: 'Jun', income: 5650, spent: 4210 },
  { month: 'Jul', income: 5720, spent: 4380 },
  { month: 'Aug', income: 5800, spent: 4590 },
  { month: 'Sep', income: 5750, spent: 4120 },
  { month: 'Oct', income: 5850, spent: 4470 },
];
