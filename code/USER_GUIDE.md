# Personal Finance Tracker - User Guide

Welcome to your Personal Finance Tracker! This guide will help you get started and make the most of the application.

## Quick Start Guide

### 1. First Time Setup

**Step 1:** Open `index.html` in your web browser

- The Dashboard will load automatically with empty data

**Step 2:** Add Your First Income (Optional)

- Go to "Expenses" tab
- Click "+ Add Expense" button
- Set Type to "Income"
- Enter the amount and details
- Click "Save Expense"

**Step 3:** Add Your First Expense

- In "Expenses" tab, click "+ Add Expense"
- Fill in the details:
  - **Date**: When the expense occurred
  - **Description**: What you spent on (e.g., "Groceries")
  - **Category**: Type of expense
  - **Amount**: How much
  - **Type**: Select "Expense"
- Click "Save Expense"

## Dashboard Overview

The dashboard is your financial command center. Here's what each element shows:

### Summary Cards (Top Row)

- **Total Income** (Green): All income added to the system
- **Total Expenses** (Red): All expenses in the system
- **Total Budget** (Blue): Total budget across all categories
- **Balance** (Yellow): Income minus expenses

### Expense Distribution Chart

Visual representation of how much you spend in each category. Larger slices mean more spending in that category.

### Budget vs Spent Chart

Compares your budgeted amount (blue) vs actual spending (red) for each category. Helps you see if you're staying within budget.

### Recent Transactions

Shows your 5 most recent transactions with quick edit/delete options.

## Managing Expenses

### Adding a New Expense

1. Click **"+ Add Expense"** button
2. Fill in the form:
   - **Date**: Use the date picker
   - **Description**: Brief note (e.g., "Lunch at cafe")
   - **Category**: Choose from dropdown
   - **Amount**: Enter the cost
   - **Type**: Choose "Expense" or "Income"
3. Click **"Save Expense"**

### Common Categories

| Category      | Examples                              |
| ------------- | ------------------------------------- |
| Food          | Groceries, restaurants, coffee        |
| Transport     | Gas, public transit, taxi, parking    |
| Entertainment | Movies, games, concerts, books        |
| Shopping      | Clothes, accessories, household items |
| Utilities     | Electricity, water, internet, phone   |
| Healthcare    | Medicine, doctor visits, gym          |
| Education     | Books, courses, tuition               |
| Other         | Miscellaneous expenses                |

### Editing an Expense

1. Go to the **Expenses** tab
2. Find the expense in the list
3. Click the **Edit (pencil)** button
4. Modify the details
5. Click **"Update Expense"**

### Deleting an Expense

1. Find the expense you want to delete
2. Click the **Delete (trash)** button
3. Confirm the deletion

### Filtering Expenses

Use the filter section to find specific expenses:

1. Select a **Category** (optional)
2. Enter **From Date** (optional)
3. Enter **To Date** (optional)
4. Click **"Filter"** button

Results update automatically below.

## Setting & Managing Budgets

### Creating a Budget

1. Go to **"Budgets"** tab
2. Click **"+ Set Budget"** button
3. Fill in:
   - **Category**: Select which category to budget for
   - **Budget Amount**: How much you want to spend
   - **Period**: Monthly, Quarterly, or Yearly
4. Click **"Save Budget"**

### Understanding Budget Cards

Each budget shows:

- **Category Name** and period
- **Budget Amount**: Your limit
- **Spent**: Amount already spent
- **Progress Bar**: Visual indicator (green=good, yellow=warning, red=over)
- **Percentage Used**: e.g., "75% used"
- **Remaining**: Money left to spend

### Budget Alerts

- **Progress Bar Colors**:
  - 🟢 Green: Under 80% of budget (Good!)
  - 🟡 Yellow: 80-100% of budget (Caution!)
  - 🔴 Red: Over 100% of budget (Over budget!)

### Modifying Budgets

1. Click the **three-dot menu** on a budget card
2. Select **Edit** or **Delete**
3. For editing: Delete and create a new budget with updated amount

## Using Reports

### Accessing Reports

1. Click **"Reports"** tab
2. Select report period from dropdown:
   - **This Month**: Current calendar month
   - **This Quarter**: Last 3 months
   - **This Year**: Last 12 months
   - **Custom**: Define your own period

### Understanding Charts

**Spending by Category (Pie Chart)**

- Shows percentage of total spending per category
- Hover over slices for exact amounts
- Helps identify biggest expense categories

**Income vs Expenses (Line Chart)**

- Tracks trends over 6 months
- Green line = Income
- Red line = Expenses
- Helps spot seasonal patterns

**Report Summary**

- **Total Income**: All income in period
- **Total Expenses**: All expenses in period
- **Balance**: Income minus expenses
- **Avg. Expense**: Average per transaction

## Common Scenarios

### Scenario 1: Weekly Spending Check

1. Go to **Dashboard**
2. Check "Recent Transactions"
3. Review spending in **Expense Distribution**
4. Compare with budgets in next tab

### Scenario 2: Monthly Budget Review

1. Go to **Reports**
2. Select "This Month"
3. Check if any budgets are exceeded
4. See which categories had most spending
5. Plan next month's budget

### Scenario 3: Finding a Specific Expense

1. Go to **Expenses** tab
2. Use filters if you remember:
   - Category
   - Date range
3. Or scroll through the transaction list
4. For recent expenses, check Dashboard first

### Scenario 4: Setting a New Budget

1. Go to **Budgets** tab
2. Review past spending in Reports
3. Click "+ Set Budget"
4. Set realistic amount based on past spending
5. Monitor in coming weeks

## Tips & Best Practices

### ✅ Do's

- **Track everything**: Even small expenses add up
- **Update regularly**: Add expenses the same day you spend
- **Be descriptive**: Use clear descriptions for easy tracking
- **Set realistic budgets**: Base them on actual spending
- **Review monthly**: Check reports to identify patterns
- **Update categories**: Keep spending organized
- **Use consistent naming**: "Lunch" not sometimes "lunch" and "LUNCH"

### ❌ Don'ts

- **Don't ignore small expenses**: $2 coffee daily = $60/month
- **Don't set unrealistic budgets**: Sets you up for failure
- **Don't mix transaction types**: Keep Income and Expenses clear
- **Don't forget date**: Accurate dates help with reporting
- **Don't ignore warnings**: Red budget alerts mean action needed
- **Don't clear browser data**: You'll lose all transactions

## Data Management

### Your Data Location

- Data is stored in your browser's LocalStorage
- No data is sent to any server
- You have complete privacy

### Backing Up Data

While there's no built-in export, you can:

1. Keep browser data permanent
2. Screenshots of important reports
3. Note key statistics regularly

### Clearing Data

To start fresh:

1. Go to browser Settings
2. Clear browsing data → Cookies and site data
3. Select the website
4. All data will be deleted

## Troubleshooting

### Q: Where is my data stored?

**A:** Locally in your browser. It's never sent anywhere. Clear browser data to delete it.

### Q: Can I use this on multiple devices?

**A:** No, data is device-specific. Each browser/device has separate data.

### Q: What if I close the browser?

**A:** Data is automatically saved. It will still be there when you reopen.

### Q: Can I edit old transactions?

**A:** Yes, edit option is available for all transactions.

### Q: Can I set budgets in the past?

**A:** Yes, set them anytime. They'll track spending from that point forward.

### Q: How far back can I go in reports?

**A:** Reports show last 6 months of data.

## Keyboard Navigation

| Key    | Action                   |
| ------ | ------------------------ |
| Tab    | Move between form fields |
| Enter  | Submit a form            |
| Escape | Close a modal/dialog     |

## Mobile Tips

- Use **landscape orientation** for better chart viewing
- **Tap carefully** on small delete/edit buttons
- **Scroll right** in tables to see all columns
- Use **date picker** for easy date entry

## Getting Most Value

### Week 1

- Add all current expenses this week
- Get familiar with categories
- Start tracking everything

### Week 2-4

- Continue adding expenses
- Review dashboard trends
- Begin noticing spending patterns

### Month 2

- Set first budgets based on Month 1 data
- Compare actual vs budget
- Identify areas to cut/increase

### Month 3+

- Use reports for decision making
- Adjust budgets as needed
- Work on financial goals

## FAQ

**Q: Is the app free?**
A: Yes, completely free to use.

**Q: Can I import data from other apps?**
A: Currently no, you need to add data manually.

**Q: What if I accidentally delete something?**
A: Unfortunately, there's no undo. Be careful when deleting.

**Q: Can I share this with family members?**
A: Each person needs their own access. Data isn't synced between devices.

**Q: Is my data secure?**
A: Yes, it stays only in your browser and is never transmitted.

---

**Happy Financial Tracking!** 💰📊
