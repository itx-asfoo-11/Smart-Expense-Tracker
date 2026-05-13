# 💰 Smart Expense Tracker

A modern, beginner-friendly finance management web application built with HTML5, CSS3, and vanilla JavaScript.

## 🌟 Features

### Core Features
- ✅ **Real-time Expense Tracking** - Add, edit, and delete transactions instantly
- ✅ **Multiple Income/Expense Categories** - Predefined categories for both income and expenses
- ✅ **Financial Summary** - View total balance, income, and expenses at a glance
- ✅ **Transaction History** - Complete transaction log with search and filter options
- ✅ **Budget Management** - Set monthly budget limits with visual progress tracking
- ✅ **Budget Warnings** - Automatic alerts when expenses exceed budget

### Advanced Features
- 📊 **Interactive Charts & Analytics** - Multiple chart types (Pie, Bar, Doughnut, Line)
  - Category-wise expense breakdown
  - Income vs Expense comparison
  - Monthly financial overview
- 🌙 **Dark/Light Mode** - Theme toggle with local storage persistence
- 💱 **Multi-Currency Support** - PKR, USD, EUR, KRW, INR, GBP
- 🎨 **Glassmorphism UI** - Modern design with smooth animations
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- 💾 **Local Storage** - All data saved locally on your device
- 📥 **Data Export** - Export your financial data as JSON

## 📋 Categories

### Expense Categories
- Food 🍔
- Shopping 🛍️
- Transport 🚗
- Bills 📄
- Education 📚
- Entertainment 🎬
- Health 🏥
- Other 📌

### Income Categories
- Salary 💵
- Freelance 💼
- Investment 📈
- Gift 🎁
- Other 📌

## 🚀 Getting Started

### Installation
1. Download or clone the project files
2. Ensure you have the following files in the same directory:
   - `index.html`
   - `styles.css`
   - `script.js`

### Usage
1. Open `index.html` in your web browser (no server required!)
2. Start adding your income and expenses
3. View your financial summary on the dashboard
4. Use the analytics section to visualize your spending patterns

## 📱 Application Structure

### 1. Dashboard Section
- **Summary Cards**: Quick view of total balance, income, expenses, and budget status
- **Quick Add Transaction**: Fast way to add new transactions
- **Recent Transactions**: Last 5 transactions at a glance
- **Budget Progress Bar**: Visual representation of budget usage

### 2. Transactions Section
- **Complete Transaction History**: All transactions with full details
- **Search Functionality**: Search transactions by title
- **Advanced Filters**:
  - Filter by type (Income/Expense)
  - Filter by category
  - Filter by date range (Today, Week, Month, Year)
- **Edit/Delete Options**: Manage individual transactions

### 3. Analytics Section
- **Category Chart**: See expenses broken down by category
- **Income vs Expense**: Compare income against expenses
- **Monthly Overview**: Track financial trends over the last 12 months
- **Chart Type Selector**: Switch between Pie, Bar, Doughnut, and Line charts

### 4. Settings Section
- **Budget Configuration**: Set and update monthly budget limit
- **Data Management**: Export data or clear all transactions
- **Application Info**: Version and usage information

## 🎯 How to Use

### Adding a Transaction
1. Navigate to the Dashboard
2. Fill in the transaction details:
   - **Title**: Description of the transaction
   - **Amount**: Transaction amount
   - **Type**: Select Income or Expense
   - **Category**: Choose from available categories
   - **Date**: Select the transaction date
3. Click "Add Transaction"

### Searching & Filtering Transactions
1. Go to the Transactions section
2. Use the search box to find transactions by title
3. Use filter dropdowns to narrow down by:
   - Transaction type
   - Category
   - Date range

### Setting Budget Limit
1. Navigate to Settings
2. Enter your desired monthly budget limit
3. Click "Save Budget"
4. The dashboard will show a warning if you exceed the budget

### Viewing Analytics
1. Go to the Analytics section
2. Select your preferred chart type (Pie, Bar, Doughnut, Line)
3. Charts update automatically based on your transactions

### Exporting Data
1. Go to Settings
2. Click "Export Data"
3. A JSON file with all your transaction data will be downloaded

## 🛠️ Technology Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Glassmorphism design, Flexbox, CSS Grid
- **JavaScript (Vanilla)** - All functionality without frameworks
- **Chart.js** - Interactive charts and data visualization
- **Local Storage API** - Data persistence

## 📊 Data Storage

All data is stored locally in your browser using the Local Storage API:
- **Transactions** - Complete transaction history
- **Currency** - Selected currency preference
- **Budget Limit** - Your monthly budget setting
- **Theme** - Dark/Light mode preference
- **Chart Type** - Last selected chart type

Data is never sent to any server and remains completely private on your device.

## 💡 Tips

1. **Set a realistic budget** - This helps you stay on track with your spending
2. **Use clear titles** - Makes it easier to search and understand transactions later
3. **Export data regularly** - Keep backups of your financial records
4. **Check analytics monthly** - Review your spending patterns to identify areas for improvement
5. **Use categories wisely** - Proper categorization helps in analyzing spending habits

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --color-income: #10b981;
    --color-expense: #ef4444;
    --color-balance: #3b82f6;
    --color-budget: #f59e0b;
}
```

### Adding New Categories
Edit the `CATEGORIES` object in `script.js`:
```javascript
const CATEGORIES = {
    expense: ['Food', 'Shopping', /* Add more */],
    income: ['Salary', 'Freelance', /* Add more */]
};
```

### Adding New Currencies
Edit the `CURRENCY_SYMBOLS` object in `script.js`:
```javascript
const CURRENCY_SYMBOLS = {
    PKR: '₨',
    USD: '$',
    // Add more currencies
};
```

## ⚙️ Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 License

This project is free to use and modify for personal and educational purposes.

## 🤝 Support

For issues or suggestions, feel free to review the code and customize it according to your needs.

## 🎓 Learning Resources

This project demonstrates:
- DOM manipulation with vanilla JavaScript
- Local Storage API usage
- Event handling and form validation
- Chart.js integration
- Responsive CSS Grid and Flexbox layouts
- Glassmorphism UI design patterns
- State management with JavaScript objects
- Array methods (filter, map, reduce)

## 🚀 Future Enhancement Ideas

- Cloud sync with Firebase
- Mobile app version
- Receipt image upload
- Budget alerts via email
- Recurring transactions
- Multi-user support
- Tax report generation
- AI-powered expense categorization

---

**Version:** 1.0  
**Last Updated:** May 2026  

Enjoy tracking your expenses! 💰
