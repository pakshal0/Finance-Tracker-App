# 💹 FinTrack - Personal Finance Tracker

A modern, feature-rich personal finance tracking application built with React and Vite. Track your income, expenses, budget, and financial analytics with an intuitive dark-themed interface.

## ✨ Features

### 📊 Dashboard
- **Overview Cards**: Quick view of total income, expenses, and net balance
- **Budget Progress**: Visual progress bar showing budget utilization
- **Category Breakdown**: Pie chart showing spending distribution by category
- **Recent Transactions**: Latest 5 transactions at a glance
- **Top Category**: Identifies your highest spending category

### 💰 Transactions Management
- **Add/Edit Transactions**: Create and modify income or expense entries
- **Search & Filter**: Search by title or notes, filter by category and type
- **Sort Options**: Sort by date, amount, or category
- **Quick Actions**: Edit or delete transactions with one click
- **Recurring Transactions**: Mark transactions as recurring

### 💳 Budget Tracker
- **Set Monthly Budget**: Define your spending limit
- **Budget Utilization**: Visual indicator of budget usage with color coding
- **Category Breakdown**: See spending by category with progress bars
- **Budget Stats**: Track budget, spent amount, and remaining balance

### 📈 Analytics
- **Category Spending (Pie Chart)**: Visual distribution of expenses by category
- **Income vs Expense (Bar Chart)**: Monthly comparison of income and expenses
- **Monthly Trend (Line Chart)**: Track income and expense trends over time

### 📥 Data Export
- **CSV Export**: Download all transactions as a CSV file for external analysis
- **Local Storage**: Automatic saving of all data to browser's local storage

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:5173` (or the URL shown in terminal)

### Build for Production

```bash
npm run build
```

The production build will be created in the `dist` directory.

## 🎯 Usage Guide

### Adding a Transaction
1. Click the **"+"** button in the bottom navigation or the **"+ Add"** button
2. Fill in the transaction details:
   - **Title**: Description of the transaction
   - **Amount**: Transaction amount in INR
   - **Type**: Select "Income" or "Expense"
   - **Category**: Choose from predefined categories
   - **Date**: Transaction date
   - **Notes**: Optional additional information
   - **Recurring**: Check if it's a recurring transaction
3. Click **"Add Transaction"**

### Managing Budget
1. Go to the **"Budget"** tab
2. Enter your monthly budget amount
3. Click **"Save"**
4. View your spending breakdown by category
5. Monitor budget utilization with the progress bar

### Viewing Analytics
1. Click the **"Analytics"** tab
2. Explore three different chart types:
   - **Pie Chart**: Category spending distribution
   - **Bar Chart**: Monthly income vs expenses
   - **Line Chart**: Monthly trends

### Exporting Data
1. Click the **"↓ Export CSV"** button in the header
2. Your transactions will be downloaded as a CSV file

## 🎨 Features Breakdown

### Categories
The app comes with 11 predefined expense categories:
- Food
- Transport
- Housing
- Entertainment
- Health
- Shopping
- Education
- Salary (income)
- Freelance (income)
- Investment
- Other

### Color Scheme
- **Primary Accent**: Blue (#3b82f6)
- **Success/Income**: Green (#10b981)
- **Danger/Expense**: Red (#ef4444)
- **Background**: Dark (#12121e)
- **Surface**: Lighter dark (#1e1e2e)

## 💾 Data Storage

All data is stored in the browser's localStorage:
- **Transactions**: `fin_txns`
- **Budget**: `fin_budget`

Your data persists across browser sessions and is never sent to any server.

## 🛠️ Technology Stack

- **React 19**: UI framework
- **Vite**: Build tool and dev server
- **Recharts**: Data visualization library
- **DM Sans Font**: Modern typography
- **CSS-in-JS**: Inline styling with React

## 🎭 UI Components

### Toast Notifications
Automatic feedback on actions with auto-dismiss after 3 seconds

### Stat Cards
Quick summary cards with color-coded borders

### Charts
Responsive charts using Recharts:
- Pie Charts
- Bar Charts
- Line Charts

### Navigation
Bottom tab navigation for easy mobile access:
- Dashboard
- Transactions
- Add
- Budget
- Analytics

## 🔍 Keyboard Shortcuts & Interactions

- **Search**: Debounced search with 300ms delay
- **Sorting**: Click sort dropdown to change sorting order
- **Filtering**: Combine multiple filters for precise results

## 📱 Responsive Design

The app is responsive and works well on:
- Desktop browsers
- Tablets
- Mobile devices

## 🐛 Error Handling

- **Validation**: Form validation for transaction creation
- **Error Messages**: Clear error messages for invalid inputs
- **Fallbacks**: Graceful fallbacks for missing data

## 🔒 Privacy

- All data stored locally in your browser
- No data is sent to external servers
- No tracking or analytics
- Complete data control in your hands

## 📊 Sample Data

The app comes with 10 sample transactions to help you get started:
- Monthly salary
- Recurring expenses (rent, gym, Netflix, etc.)
- One-time purchases
- Income from freelance work

Delete them as you add your own transactions.

## 🚀 Future Enhancements

Potential features for future versions:
- Budget alerts and notifications
- Multi-currency support
- Recurring transaction automation
- Advanced reporting
- Data backup and sync
- Mobile app

## 📝 License

This project is open source and available for personal use.

## 🤝 Contributing

Contributions are welcome! Feel free to fork, modify, and improve the app.

## 📞 Support

For issues or questions, refer to the code comments and inline documentation.

---

**Made with ❤️ for better personal finance management**
