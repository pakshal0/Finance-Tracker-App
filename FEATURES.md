# FinTrack - Feature Documentation

## 📋 Table of Contents
1. [Dashboard](#dashboard)
2. [Transactions](#transactions)
3. [Add/Edit Transaction](#addedit-transaction)
4. [Budget Tracker](#budget-tracker)
5. [Analytics](#analytics)
6. [Export CSV](#export-csv)

---

## 📊 Dashboard

The Dashboard is your at-a-glance view of your financial health.

### Components

#### Overview Cards (Top Section)
Shows 4 key metrics:
- **Total Income**: Sum of all income transactions
- **Total Expenses**: Sum of all expense transactions
- **Net Balance**: Income minus Expenses (color changes based on positive/negative)
- **Top Category**: Your highest spending category

#### Budget Progress (Second Section)
- Visual progress bar showing how much of your monthly budget you've used
- Color coding:
  - 🟢 Green: 0-70% used (Safe zone)
  - 🟡 Orange: 70-90% used (Warning zone)
  - 🔴 Red: 90-100%+ used (Danger zone)
- Shows both spent amount and budget amount

#### Category Breakdown Chart (Left Bottom)
- Donut/Pie chart showing expense distribution
- Top 5 spending categories
- Interactive - hover to see amounts
- Each category has a unique color

#### Recent Transactions (Right Bottom)
- Latest 5 transactions
- Shows title, category, and amount
- Color-coded (green for income, red for expenses)
- "View all →" button to go to Transactions page

---

## 💰 Transactions

Complete transaction management hub.

### Features

#### Search & Filter
- **Search Box**: 
  - Real-time search through title and notes
  - Debounced (300ms delay for performance)
  - Case-insensitive

- **Category Filter**:
  - Dropdown with all 11 categories
  - Select "All" to see everything
  - Single category selection

- **Type Filter**:
  - Income / Expense / All
  - Quickly view specific transaction types

- **Sort Options**:
  - By Date (newest first)
  - By Amount (highest first)
  - By Category (alphabetical)

#### Transaction Cards
Each transaction shows:
- **Status Badge**: "RECURRING" label if applicable
- **Icon**: 💰 for income, 💸 for expenses
- **Title**: Transaction description
- **Category & Date**: Category name and transaction date
- **Notes**: Optional notes (truncated if too long)
- **Amount**: Colored based on type
- **Action Buttons**: Edit and Delete

#### Add Transaction Button
Quick access to add new transactions from the Transactions page.

---

## ➕ Add/Edit Transaction

Form for creating and modifying transactions.

### Form Fields

#### Title * (Required)
- Text input
- Example: "Netflix subscription", "Coffee", "Salary"
- Validation: Cannot be empty

#### Amount * (Required)
- Number input
- In Indian Rupees (₹)
- Validation: Must be a positive number

#### Type
- Dropdown: Expense / Income
- Default: Expense

#### Category
- Dropdown with 11 options:
  1. Food
  2. Transport
  3. Housing
  4. Entertainment
  5. Health
  6. Shopping
  7. Education
  8. Salary (income)
  9. Freelance (income)
  10. Investment
  11. Other

#### Date * (Required)
- Date picker
- Defaults to today's date
- Past, present, and future dates allowed

#### Notes (Optional)
- Text area
- Multi-line input for additional details
- Example: "Monthly subscription", "Birthday gift"

#### Recurring
- Checkbox
- Mark transactions that happen regularly
- Visual indicator on transaction cards

### Validation
- Shows red error messages below fields
- Prevents submission if validation fails
- Clear error messages guide correction

### Actions
- **Add/Update Button**: Submits the form
- **Cancel Button**: Returns to Transactions page

---

## 💳 Budget Tracker

Manage your spending budget and track category-wise spending.

### Budget Setting
- **Input Field**: Set monthly budget amount
- **Save Button**: Confirms the budget
- **Toast Notification**: Confirms when budget is updated

### Budget Stats (Cards)
Three cards showing:
- **Budget**: Your monthly budget limit
- **Spent**: Total expenses this month
- **Remaining**: Budget minus spent amount (color-coded)

### Budget Utilization Progress
- Large progress bar showing percentage used
- Color coding based on usage percentage:
  - 🟢 Green: 0-70%
  - 🟡 Orange: 70-90%
  - 🔴 Red: 90%+
- Smooth animation when value changes

### Spending by Category
Detailed breakdown showing:
- Category name
- Amount spent in that category
- Percentage of budget used by that category
- Visual progress bar for each category
- Color-coded bars matching category colors

---

## 📈 Analytics

Advanced financial analysis with three different visualizations.

### 1. Category Spending (Pie Chart)
- Shows all expense categories
- Percentage labels on each slice
- Interactive tooltips showing amounts
- Large, clear visualization
- Helps identify spending patterns

### 2. Income vs Expense (Bar Chart)
- Monthly comparison
- Two bars per month: Income and Expense
- Green bars for income
- Red bars for expenses
- X-axis: Month (YYYY-MM)
- Y-axis: Amount in thousands (₹k)
- Easy month-to-month comparison

### 3. Monthly Trend (Line Chart)
- Two lines: Income and Expense
- Shows trends over time
- Dots at data points for clarity
- Green line for income trend
- Red line for expense trend
- Identify when you're earning vs spending more

### Features
- **Interactive Tooltips**: Hover over any data point to see exact amounts
- **Legend**: Shows what each color represents
- **Responsive**: Charts adapt to screen size
- **Dark Theme**: Charts styled to match app's dark aesthetic

---

## 📥 Export CSV

Export all your transaction data.

### How to Export
1. Click **"↓ Export CSV"** button in the header
2. File downloads automatically as `transactions.csv`

### CSV Format
Includes columns:
- ID
- Title
- Amount
- Category
- Type (Income/Expense)
- Date
- Notes
- Recurring (true/false)

### Use Cases
- Backup your data
- Import to spreadsheet applications
- Tax purposes
- Financial analysis tools
- Data migration

---

## 🎨 User Interface Details

### Color Scheme
- **Primary**: Blue (#3b82f6) - for accents and CTA buttons
- **Success/Income**: Green (#10b981)
- **Danger/Expense**: Red (#ef4444)
- **Warning**: Orange (#f97316)
- **Secondary**: Purple (#8b5cf6)
- **Background**: Dark (#12121e)
- **Surface**: Darker (#1a1a2e, #1e1e2e)
- **Text**: Light (#f1f1f1)
- **Muted**: (#888, #aaa)

### Typography
- Font: DM Sans (from Google Fonts)
- Headings: Bold (700 weight)
- Body: Regular/Medium (400-600 weight)

### Spacing & Layout
- Consistent 16-24px gaps between sections
- Rounded corners: 8-16px
- Grid layouts for responsive design
- Flexbox for flexible arrangements

---

## 📱 Navigation

### Bottom Tab Bar
Fixed navigation bar with 5 main sections:
- **⊞ Dashboard**: Financial overview
- **↕ Transactions**: List and manage transactions
- **+ Add**: Create new transactions
- **◎ Budget**: Budget management
- **▦ Analytics**: Charts and analysis

### Header
- App branding: "💹 FinTrack"
- Export CSV button
- Sticky (stays at top when scrolling)

---

## 💾 Data Management

### Local Storage
All data stored in browser's localStorage:
- Key: `fin_txns` (transactions array)
- Key: `fin_budget` (monthly budget number)

### Data Persistence
- Auto-saves on every change
- Persists across browser sessions
- Survives page refreshes
- Lost if browser data is cleared

### Sample Data
10 pre-loaded transactions to explore features:
- Various categories and types
- Recurring and one-time transactions
- Mix of income and expenses
- Different date ranges

---

## 🔧 Advanced Features

### Debounced Search
- 300ms delay before searching
- Reduces unnecessary re-renders
- Smooth, responsive search experience

### Memoized Calculations
- Complex calculations cached
- Only recalculate when dependencies change
- Better performance with large datasets

### Form Validation
- Real-time validation feedback
- Clear error messages
- Prevents invalid data submission

### Toast Notifications
- Auto-dismiss after 3 seconds
- Success (green) and error (red) variants
- Non-intrusive notifications

---

## 🎯 Typical Workflows

### Daily Expense Tracking
1. Open app
2. Click "+" to add transaction
3. Enter expense details
4. Click "Add Transaction"
5. Continue with other expenses

### Weekly Review
1. Go to Transactions tab
2. Review entries from the week
3. Check category-wise spending
4. Adjust budget if needed

### Monthly Analysis
1. Navigate to Analytics
2. View trends and patterns
3. Identify high-spending categories
4. Plan budget for next month

### Quarterly Backup
1. Click "Export CSV"
2. Store file safely
3. Use for tax purposes or records

---

## 🚀 Keyboard Tips

- Use **Tab** to navigate between form fields
- Press **Enter** to submit forms
- Use **Ctrl+F** to search on the page
- Click sort/filter dropdowns to change options

---

## 📊 Data Insights

### What Numbers Mean
- **Total Income**: All money earned
- **Total Expenses**: All money spent
- **Net Balance**: Your true financial position
- **Budget Utilization %**: How much of your budget is used
- **Top Category**: Where you spend the most

### Understanding Charts
- **Pie Chart**: Helps see budget distribution
- **Bar Chart**: Compare income vs expenses monthly
- **Line Chart**: Identify trends and patterns

---

This documentation covers all major features and workflows in FinTrack. For specific questions, check the inline code comments!
