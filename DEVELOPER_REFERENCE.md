# FinTrack - Developer Reference

## 📚 Component Architecture

### Component Tree

```
App
├── FinanceProvider
│   ├── Header
│   ├── PageContent
│   │   ├── Dashboard
│   │   │   ├── StatCard (×4)
│   │   │   └── Charts (Pie)
│   │   ├── Transactions
│   │   │   ├── Search & Filters
│   │   │   └── TransactionCard (×n)
│   │   ├── AddTransaction
│   │   ├── Budget
│   │   │   ├── BudgetInput
│   │   │   ├── StatsCards
│   │   │   ├── ProgressBar
│   │   │   └── CategoryBreakdown
│   │   ├── Analytics
│   │   │   ├── PieChart
│   │   │   ├── BarChart
│   │   │   └── LineChart
│   ├── BottomNav
│   └── Toast
```

## 🔌 Context API

### FinanceContext

Provides financial data and operations throughout the app.

```javascript
{
  transactions: [],      // Array of transaction objects
  addTransaction(t),     // Add new transaction
  deleteTransaction(id), // Delete by ID
  updateTransaction(id, data), // Update by ID
  budget: 50000,        // Monthly budget
  setBudget(amount)     // Update budget
}
```

## 🗂️ Data Structures

### Transaction Object

```javascript
{
  id: "1234567890",           // Unique identifier (timestamp)
  title: "Netflix",           // Transaction name
  amount: 649,                // Amount in INR
  category: "Entertainment",  // One of CATEGORIES
  type: "expense",            // "expense" or "income"
  date: "2026-03-06",        // YYYY-MM-DD format
  notes: "",                  // Optional notes
  recurring: true             // Is it recurring?
}
```

## 🎨 Constants

### CATEGORIES
```javascript
const CATEGORIES = [
  "Food", "Transport", "Housing", "Entertainment",
  "Health", "Shopping", "Education", "Salary",
  "Freelance", "Investment", "Other"
]
```

### COLORS
```javascript
const COLORS = [
  "#f97316", "#3b82f6", "#10b981", "#8b5cf6",
  "#ef4444", "#f59e0b", "#06b6d4", "#84cc16",
  "#ec4899", "#6366f1", "#14b8a6"
]
// One color per category
```

### NAV
```javascript
const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "transactions", label: "Transactions", icon: "↕" },
  { id: "add", label: "Add", icon: "+" },
  { id: "budget", label: "Budget", icon: "◎" },
  { id: "analytics", label: "Analytics", icon: "▦" }
]
```

## 🔧 Hooks

### useDebounce
Custom hook for debouncing search input.

```javascript
function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  // Returns debounced value after delay
  return debounced;
}

// Usage:
const debouncedSearch = useDebounce(search, 300);
```

## 🎯 Utility Functions

### formatCurrency
Formats numbers as INR currency.

```javascript
function formatCurrency(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(n);
}

// Usage:
formatCurrency(1000) // "₹1,000"
```

### exportCSV
Exports transactions to CSV file.

```javascript
function exportCSV(transactions) {
  const header = "ID,Title,Amount,Category,Type,Date,Notes,Recurring\n";
  const rows = transactions.map(t => 
    `${t.id},"${t.title}",${t.amount},...`
  ).join("\n");
  // Creates blob and triggers download
}
```

## 📊 Component Reference

### StatCard
Small info cards for dashboard.

**Props:**
- `label` (string): Card label
- `value` (string): Display value
- `color` (string): Color code
- `sub` (string, optional): Subtitle

### Toast
Notification component.

**Props:**
- `msg` (string): Message text
- `type` (string): "success" or "error"
- `onClose` (function): Dismiss callback

### Dashboard
Main overview page.

**Features:**
- Income/Expense/Balance summary
- Budget progress indicator
- Category breakdown chart
- Recent transactions list

### Transactions
Transaction list and management.

**Features:**
- Search functionality
- Category filtering
- Type filtering (income/expense)
- Sorting options
- Edit/Delete buttons

### AddTransaction
Form for creating/editing transactions.

**Props:**
- `setPage` (function): Navigation
- `toast` (function): Notifications
- `editData` (object, optional): For editing
- `onDone` (function, optional): Completion callback

### Budget
Budget management page.

**Features:**
- Budget input and save
- Budget stats cards
- Utilization progress bar
- Category-wise spending

### Analytics
Charts and analysis page.

**Features:**
- Pie chart (category spending)
- Bar chart (monthly income vs expense)
- Line chart (trends)

## 🗄️ localStorage Keys

```javascript
// Transactions array
localStorage.getItem("fin_txns")      // JSON string
localStorage.setItem("fin_txns", data)

// Monthly budget
localStorage.getItem("fin_budget")     // String number
localStorage.setItem("fin_budget", amount)
```

## 🎨 Inline Style Objects

### Common Style Patterns

```javascript
// Button
const button = {
  background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
  border: "none",
  borderRadius: 10,
  padding: "10px 20px",
  color: "#fff",
  fontWeight: 700,
  cursor: "pointer"
}

// Input
const input = {
  background: "#2a2a3e",
  border: "1px solid #3a3a5c",
  borderRadius: 10,
  padding: "10px 14px",
  color: "#f1f1f1",
  fontSize: 14,
  outline: "none"
}

// Card
const card = {
  background: "#1e1e2e",
  borderRadius: 16,
  padding: 20
}
```

## 🔄 Data Flow

### Adding Transaction
1. User fills form in AddTransaction
2. Form validates
3. `addTransaction()` called from context
4. State updated
5. localStorage auto-updates
6. Components re-render
7. Toast notification shows

### Updating Budget
1. User enters amount in Budget page
2. User clicks Save
3. `setBudget()` called from context
4. State updated
5. localStorage auto-updates
6. Stats recalculate
7. Toast notification shows

### Searching Transactions
1. User types in search box
2. State updates immediately
3. Debounce timer starts (300ms)
4. After delay, `debouncedSearch` updates
5. `filtered` array recalculates
6. Component re-renders with filtered results

## 🎯 Performance Optimizations

### useMemo
Used for expensive calculations:
```javascript
const catSpend = useMemo(() => {
  // Complex calculation
  return result;
}, [transactions]); // Recalculate only when transactions change
```

### useCallback
Used for callback functions:
```javascript
const toast = useCallback((msg, type="success") => {
  setToastMsg({msg, type});
}, []); // Stable reference
```

## 🔐 State Management

### Component State
```javascript
// Page navigation
const [page, setPage] = useState("dashboard");

// Toast notification
const [toastMsg, setToastMsg] = useState(null);

// Form data
const [form, setForm] = useState({...});

// Search/Filter
const [search, setSearch] = useState("");
const [filterCat, setFilterCat] = useState("All");
```

### Context State
```javascript
// Global financial data
const [transactions, setTransactions] = useState([...]);
const [budget, setBudget] = useState(50000);
```

## 🎯 Key Algorithms

### Calculate Category Totals
```javascript
const m = {};
transactions
  .filter(t => t.type === "expense")
  .forEach(t => {
    m[t.category] = (m[t.category] || 0) + t.amount;
  });
return Object.entries(m).map(([name, value]) => ({name, value}));
```

### Filter and Sort
```javascript
const filtered = transactions
  .filter(t => {
    // Search, category, type filters
    return true; // if passes all filters
  })
  .sort((a, b) => {
    // Sort by date, amount, or category
    return result;
  });
```

### Monthly Data Aggregation
```javascript
const m = {};
transactions.forEach(t => {
  const month = t.date.slice(0, 7); // YYYY-MM
  if (!m[month]) m[month] = { month, income: 0, expense: 0 };
  if (t.type === "income") m[month].income += t.amount;
  else m[month].expense += t.amount;
});
return Object.values(m).sort((a,b) => a.month.localeCompare(b.month));
```

## 📱 Responsive Breakpoints

Currently no CSS media queries, but inline styles adapt:
- Desktop: Full layout
- Tablet: Stack better, smaller gaps
- Mobile: Single column layout

To improve mobile responsiveness, add media queries to App.css.

## 🔗 Dependencies Used

```json
{
  "react": "^19.2.4",
  "react-dom": "^19.2.4",
  "recharts": "^2.14.0",
  "vite": "^8.0.1"
}
```

### What Each Does
- **React**: UI library
- **React DOM**: Renders React to browser
- **Recharts**: Charts and graphs
- **Vite**: Build tool and dev server

## 🎬 Event Handlers

### Form Submission
```javascript
const handleSubmit = () => {
  if (!validate()) return;
  if (editData) {
    updateTransaction(editData.id, {...});
  } else {
    addTransaction({...});
  }
  toast("Success!", "success");
};
```

### Filtering
```javascript
const handleFilterChange = (value) => {
  setFilterCat(value); // Updates state
  // filtered re-calculates automatically
};
```

## 🧪 Testing Scenarios

1. **Add Transaction**: Fill form, submit, verify in list
2. **Edit Transaction**: Click edit, modify, verify changes
3. **Delete Transaction**: Click delete, verify removal
4. **Set Budget**: Enter amount, verify display
5. **Search**: Type keywords, verify filtering
6. **Filter**: Change filters, verify results
7. **Export CSV**: Click export, verify file
8. **Clear Data**: Delete all, verify empty state
9. **Load Sample**: Refresh page, verify data persists
10. **View Charts**: Switch to Analytics, verify rendering

## 🚀 Deployment Considerations

1. Build size: ~170KB gzipped
2. No build-time dependencies
3. Can be hosted on any static server
4. Works offline after initial load
5. No backend required

## 📝 Code Comments

All major sections have comment headers:
```javascript
// ─── CONTEXT ────────────────────────────────────
// ─── TOAST ───────────────────────────────────────
// ─── DASHBOARD ───────────────────────────────────
// etc.
```

---

**This reference covers the main architectural aspects. For implementation details, see inline code comments!**
