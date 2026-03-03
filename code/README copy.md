# Personal Finance Tracker

A comprehensive web-based Personal Finance Tracker built with HTML, CSS, JavaScript, jQuery, and Bootstrap. This application helps users manage their finances, set budgets, and track expenses effectively.

## Features

### 📊 Dashboard

- **Summary Cards**: Display total income, total expenses, total budgets, and balance at a glance
- **Visual Charts**:
  - Doughnut chart for expense distribution by category
  - Bar chart comparing budget vs actual spending
- **Recent Transactions**: View the latest 5 transactions with quick edit/delete options

### 💰 Expense Management

- **Add Expenses/Income**: Record financial transactions with date, description, category, and amount
- **Edit Transactions**: Modify existing transactions
- **Delete Transactions**: Remove unwanted entries
- **Advanced Filtering**: Filter expenses by category and date range
- **Transaction List**: View all expenses in a sortable, searchable table

### 💳 Budget Management

- **Set Budgets**: Create budgets for different expense categories
- **Budget Tracking**: Visual progress bars showing budget usage
- **Budget Status**: Real-time alerts when budget is exceeded
- **Budget Cards**: Display remaining budget and spent amount per category
- **Edit/Delete Budgets**: Manage your budget allocations

### 📈 Financial Reports

- **Category Breakdown**: Pie chart showing spending distribution
- **Income vs Expenses**: Line chart tracking trends over 6 months
- **Report Summary**: Key metrics including total income, expenses, balance, and average expense
- **Multiple Report Periods**: View reports for current month, quarter, year, or custom period

## Expense Categories

- 🍔 Food
- 🚗 Transport
- 🎬 Entertainment
- 🛍️ Shopping
- 💡 Utilities
- 🏥 Healthcare
- 📚 Education
- 📌 Other

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients and animations
- **JavaScript (ES6+)**: Core application logic
- **jQuery**: DOM manipulation and event handling
- **Bootstrap 5**: Responsive grid and components
- **Chart.js**: Data visualization
- **Font Awesome**: Icon library

## Installation & Usage

1. **Download/Extract Files**: Ensure all files are in the correct folder structure:

   ```
   /uiux
   ├── index.html
   ├── css/
   │   └── style.css
   └── js/
       └── app.js
   ```

2. **Open in Browser**: Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)

3. **Start Managing Finances**:
   - Navigate through tabs: Dashboard, Expenses, Budgets, Reports
   - Add your first expense or income
   - Set budgets for different categories
   - Monitor spending through charts and reports

## Data Storage

- All data is stored locally in the browser using **LocalStorage**
- No data is sent to any server
- Data persists between browser sessions
- Clear browser data to delete all stored information

## How to Use Each Section

### Dashboard

1. View your financial summary at a glance
2. Check recent transactions
3. Monitor expense distribution
4. Compare budgets vs actual spending

### Expenses

1. Click "Add Expense" button
2. Fill in the details (date, description, category, amount, type)
3. Click "Save Expense"
4. View all expenses in the list below
5. Use filters to find specific transactions
6. Edit or delete transactions as needed

### Budgets

1. Click "Set Budget" button
2. Select category and enter budget amount
3. Choose budget period (monthly, quarterly, yearly)
4. Click "Save Budget"
5. Monitor budget cards showing progress and remaining balance
6. Visual alerts when budget is exceeded

### Reports

1. Select report period (This Month, Quarter, Year, Custom)
2. View spending by category pie chart
3. Check income vs expenses trend line
4. Review report summary with key metrics
5. All charts update automatically with new data

## Features in Detail

### Visual Feedback

- Color-coded categories for easy identification
- Progress bars for budget utilization
- Gradient cards for visual appeal
- Responsive animations
- Alerts for successful actions

### Data Validation

- Required field validation
- Amount format validation
- Date range validation
- Duplicate budget prevention

### Responsive Design

- Mobile-friendly interface
- Touch-optimized buttons
- Responsive tables and charts
- Collapsible navigation menu
- Works on desktop, tablet, and mobile devices

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Tips for Best Results

1. **Regular Updates**: Keep your expenses updated for accurate reports
2. **Realistic Budgets**: Set budgets based on historical spending
3. **Category Consistency**: Use consistent category names for better tracking
4. **Monthly Review**: Review your financial reports monthly
5. **Backup Data**: Regularly screenshot or export important data

## Keyboard Shortcuts

- Tab through form fields
- Enter to submit forms
- Escape to close modals

## Future Enhancement Possibilities

- Data export to CSV/PDF
- Monthly/yearly comparisons
- Expense alerts
- Recurring expenses
- Currency support
- Dark mode
- Multi-user support
- Cloud sync

## Support & Troubleshooting

### Data Not Saving?

- Check if browser allows LocalStorage
- Clear browser cache and try again
- Ensure JavaScript is enabled

### Charts Not Showing?

- Ensure Chart.js CDN is accessible
- Check browser console for errors
- Refresh the page

### Styling Issues?

- Update Bootstrap and ensure CDN is working
- Clear browser cache
- Try a different browser

## License

Free to use and modify for personal and educational purposes.

---

**Version**: 1.0  
**Last Updated**: March 2024  
**Created with**: HTML, CSS, JavaScript, jQuery, Bootstrap, Chart.js
