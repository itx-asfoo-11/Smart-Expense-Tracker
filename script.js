// Smart Expense Tracker - Main JavaScript

// ============================================
// CONSTANTS & CONFIGURATION
// ============================================

const CATEGORIES = {
    expense: ['Food', 'Shopping', 'Transport', 'Bills', 'Education', 'Entertainment', 'Health', 'Other'],
    income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other']
};

const CURRENCY_SYMBOLS = {
    PKR: '₨',
    USD: '$',
    EUR: '€',
    KRW: '₩',
    INR: '₹',
    GBP: '£'
};

// ============================================
// STATE MANAGEMENT
// ============================================

let state = {
    transactions: [],
    currency: 'PKR',
    budgetLimit: 5000,
    isDarkMode: false,
    chartType: 'pie'
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    loadState();
    initializeEventListeners();
    setDefaultDate();
    populateCategories();
    applyTheme();
    updateDashboard();
    renderRecentTransactions();
});

// ============================================
// EVENT LISTENERS
// ============================================

function initializeEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', navigateToSection);
    });

    // Theme Toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Currency Selector
    document.getElementById('currencySelect').addEventListener('change', changeCurrency);

    // Transaction Form
    document.getElementById('transactionForm').addEventListener('submit', addTransaction);

    // Transaction Type Change
    document.getElementById('type').addEventListener('change', updateCategories);

    // Search & Filter
    document.getElementById('searchInput').addEventListener('input', filterTransactions);
    document.getElementById('filterType').addEventListener('change', filterTransactions);
    document.getElementById('filterCategory').addEventListener('change', filterTransactions);
    document.getElementById('filterDate').addEventListener('change', filterTransactions);

    // Chart Controls
    document.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', changeChartType);
    });

    // Settings
    document.getElementById('saveBudget').addEventListener('click', saveBudgetLimit);
    document.getElementById('exportData').addEventListener('click', exportData);
    document.getElementById('clearData').addEventListener('click', clearAllData);
}

// ============================================
// NAVIGATION
// ============================================

function navigateToSection(e) {
    e.preventDefault();
    
    // Update active links
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    e.target.classList.add('active');

    // Show/hide sections
    const sectionId = e.target.dataset.section;
    document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');

    // Update specific sections
    if (sectionId === 'transactions') {
        renderAllTransactions();
    } else if (sectionId === 'analytics') {
        setTimeout(() => {
            renderCharts();
        }, 100);
    } else if (sectionId === 'settings') {
        updateSettingsDisplay();
    }
}

// ============================================
// THEME MANAGEMENT
// ============================================

function toggleTheme() {
    state.isDarkMode = !state.isDarkMode;
    applyTheme();
    saveState();
}

function applyTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('themeToggle');
    
    if (state.isDarkMode) {
        body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    } else {
        body.classList.remove('dark-mode');
        themeToggle.textContent = '🌙';
    }
}

// ============================================
// CURRENCY MANAGEMENT
// ============================================

function changeCurrency(e) {
    state.currency = e.target.value;
    saveState();
    updateDashboard();
    renderRecentTransactions();
    renderAllTransactions();
    document.querySelectorAll('[id$="Currency"]').forEach(el => {
        el.textContent = state.currency;
    });
}

// ============================================
// CATEGORY MANAGEMENT
// ============================================

function populateCategories() {
    const categorySelect = document.getElementById('category');
    const filterCategorySelect = document.getElementById('filterCategory');
    
    const expenseCategories = CATEGORIES.expense;
    
    categorySelect.innerHTML = '<option value="">Select Category</option>';
    expenseCategories.forEach(cat => {
        categorySelect.innerHTML += `<option value="${cat}">${cat}</option>`;
    });

    // Populate filter categories
    let filterHTML = '<option value="">All Categories</option>';
    [...CATEGORIES.expense, ...CATEGORIES.income].forEach(cat => {
        if (!filterHTML.includes(`value="${cat}"`)) {
            filterHTML += `<option value="${cat}">${cat}</option>`;
        }
    });
    filterCategorySelect.innerHTML = filterHTML;
}

function updateCategories() {
    const typeSelect = document.getElementById('type');
    const categorySelect = document.getElementById('category');
    const type = typeSelect.value;
    
    const categories = CATEGORIES[type];
    categorySelect.innerHTML = '<option value="">Select Category</option>';
    categories.forEach(cat => {
        categorySelect.innerHTML += `<option value="${cat}">${cat}</option>`;
    });
}

// ============================================
// TRANSACTION MANAGEMENT
// ============================================

function addTransaction(e) {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    // Validation
    if (!title || !amount || amount <= 0 || !category || !date) {
        showNotification('Please fill in all fields with valid values', 'warning');
        return;
    }

    // Create transaction object
    const transaction = {
        id: Date.now(),
        title,
        amount,
        type,
        category,
        date,
        timestamp: new Date().getTime()
    };

    state.transactions.unshift(transaction);
    saveState();
    
    // Reset form
    document.getElementById('transactionForm').reset();
    setDefaultDate();

    // Update UI
    updateDashboard();
    renderRecentTransactions();
    checkBudgetWarning();
    filterTransactions();

    // Show success message
    showNotification(`✨ ${type === 'income' ? 'Income' : 'Expense'} of ${CURRENCY_SYMBOLS[state.currency]}${amount.toFixed(2)} added!`, 'success');
}

function deleteTransaction(id) {
    showConfirmationDialog(
        'Delete Transaction?',
        'Are you sure you want to delete this transaction? This action cannot be undone.',
        () => {
            state.transactions = state.transactions.filter(t => t.id !== id);
            saveState();
            updateDashboard();
            renderRecentTransactions();
            renderAllTransactions();
            filterTransactions();
            checkBudgetWarning();
            showNotification('Transaction deleted successfully!', 'success');
        }
    );
}

function editTransaction(id) {
    const transaction = state.transactions.find(t => t.id === id);
    if (!transaction) return;

    // Populate form with transaction data
    document.getElementById('title').value = transaction.title;
    document.getElementById('amount').value = transaction.amount;
    document.getElementById('type').value = transaction.type;
    document.getElementById('date').value = transaction.date;

    // Update categories for the type
    updateCategories();
    
    setTimeout(() => {
        document.getElementById('category').value = transaction.category;
    }, 100);

    // Delete original transaction
    state.transactions = state.transactions.filter(t => t.id !== id);

    // Scroll to form
    document.querySelector('.quick-add-section').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('title').focus();
    
    showNotification('Edit mode activated. Make changes and submit!', 'info');
}

function showConfirmationDialog(title, message, onConfirm, onCancel = null) {
    const dialog = document.createElement('div');
    dialog.className = 'confirmation-dialog';
    dialog.innerHTML = `
        <div class="confirmation-overlay"></div>
        <div class="confirmation-content">
            <h3>${title}</h3>
            <p>${message}</p>
            <div class="confirmation-buttons">
                <button class="btn btn-secondary btn-sm cancel-btn">Cancel</button>
                <button class="btn btn-danger btn-sm confirm-btn">Delete</button>
            </div>
        </div>
    `;

    document.body.appendChild(dialog);
    dialog.classList.add('show');

    const cancelBtn = dialog.querySelector('.cancel-btn');
    const confirmBtn = dialog.querySelector('.confirm-btn');
    const overlay = dialog.querySelector('.confirmation-overlay');

    const close = () => {
        dialog.classList.remove('show');
        setTimeout(() => dialog.remove(), 300);
    };

    cancelBtn.addEventListener('click', () => {
        close();
        if (onCancel) onCancel();
    });

    confirmBtn.addEventListener('click', () => {
        close();
        onConfirm();
    });

    overlay.addEventListener('click', close);
}

// ============================================
// RENDERING FUNCTIONS
// ============================================

function renderRecentTransactions() {
    const container = document.getElementById('recentTransList');
    const recent = state.transactions.slice(0, 5);

    if (recent.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">💸</div>
                <p>No transactions yet</p>
                <small>Add your first transaction to get started</small>
            </div>
        `;
        return;
    }

    container.innerHTML = recent.map(trans => createTransactionElement(trans, true)).join('');
    attachTransactionEventListeners();
}

function renderAllTransactions() {
    const container = document.getElementById('allTransList');
    const transactions = state.transactions;

    if (transactions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <p>No transactions found</p>
                <small>Your transactions will appear here</small>
            </div>
        `;
        return;
    }

    container.innerHTML = transactions.map(trans => createTransactionElement(trans, false)).join('');
    attachTransactionEventListeners();
}

function createTransactionElement(transaction, isRecent = false) {
    const symbol = CURRENCY_SYMBOLS[state.currency];
    const amountClass = transaction.type === 'income' ? 'income' : 'expense';
    const amountSign = transaction.type === 'income' ? '+' : '-';
    const dateObj = new Date(transaction.date);
    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const categoryEmoji = getCategoryEmoji(transaction.category);

    return `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-title">${categoryEmoji} ${transaction.title}</div>
                <div class="transaction-meta">
                    <span>${transaction.category}</span>
                    <span>${formattedDate}</span>
                    <span>${transaction.type === 'income' ? '📈 Income' : '📉 Expense'}</span>
                </div>
            </div>
            <div class="transaction-amount ${amountClass}">
                ${amountSign}${symbol}${transaction.amount.toFixed(2)}
            </div>
            ${!isRecent ? `
                <div class="transaction-actions">
                    <button class="transaction-btn edit-btn" data-id="${transaction.id}">Edit</button>
                    <button class="transaction-btn delete delete-btn" data-id="${transaction.id}">Delete</button>
                </div>
            ` : ''}
        </div>
    `;
}

function attachTransactionEventListeners() {
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => editTransaction(parseInt(btn.dataset.id)));
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteTransaction(parseInt(btn.dataset.id)));
    });
}

// ============================================
// FILTERING & SEARCHING
// ============================================

function filterTransactions() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const typeFilter = document.getElementById('filterType').value;
    const categoryFilter = document.getElementById('filterCategory').value;
    const dateFilter = document.getElementById('filterDate').value;

    let filtered = state.transactions.filter(trans => {
        // Search filter
        if (searchTerm && !trans.title.toLowerCase().includes(searchTerm)) {
            return false;
        }

        // Type filter
        if (typeFilter && trans.type !== typeFilter) {
            return false;
        }

        // Category filter
        if (categoryFilter && trans.category !== categoryFilter) {
            return false;
        }

        // Date filter
        if (dateFilter) {
            const transDate = new Date(trans.date);
            const today = new Date();
            
            switch(dateFilter) {
                case 'today':
                    if (transDate.toDateString() !== today.toDateString()) return false;
                    break;
                case 'week':
                    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
                    if (transDate < weekAgo) return false;
                    break;
                case 'month':
                    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
                    if (transDate < monthAgo) return false;
                    break;
                case 'year':
                    const yearAgo = new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000);
                    if (transDate < yearAgo) return false;
                    break;
            }
        }

        return true;
    });

    renderFilteredTransactions(filtered);
}

function renderFilteredTransactions(transactions) {
    const container = document.getElementById('allTransList');

    if (transactions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔍</div>
                <p>No transactions found</p>
                <small>Try adjusting your filters</small>
            </div>
        `;
        return;
    }

    container.innerHTML = transactions.map(trans => createTransactionElement(trans, false)).join('');
    attachTransactionEventListeners();
}

// ============================================
// DASHBOARD UPDATES
// ============================================

function updateDashboard() {
    updateSummaryCards();
    updateBudgetStatus();
    updateAnalyticsStats();
    checkBudgetWarning();
}

function updateSummaryCards() {
    const income = state.transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const expense = state.transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = income - expense;
    const savingsPercentage = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;
    const spendingPercentage = income > 0 ? ((expense / income) * 100).toFixed(1) : 0;

    const symbol = CURRENCY_SYMBOLS[state.currency];

    document.getElementById('totalBalance').textContent = symbol + balance.toFixed(2);
    document.getElementById('totalIncome').textContent = symbol + income.toFixed(2);
    document.getElementById('totalExpense').textContent = symbol + expense.toFixed(2);
    
    document.getElementById('savingsPercentage').textContent = savingsPercentage + '%';
    document.getElementById('spendingPercentage').textContent = spendingPercentage + '%';
}

function updateBudgetStatus() {
    const expense = state.transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const percentage = Math.min((expense / state.budgetLimit) * 100, 100);
    
    document.getElementById('budgetFill').style.width = percentage + '%';
    document.getElementById('budgetUsed').textContent = expense.toFixed(2);
    document.getElementById('budgetLimit').textContent = state.budgetLimit.toFixed(2);
}

function checkBudgetWarning() {
    const expense = state.transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const budgetPercentage = (expense / state.budgetLimit) * 100;
    const warningEl = document.getElementById('budgetWarning');
    const budgetFill = document.getElementById('budgetFill');
    const budgetPercentageEl = document.getElementById('budgetPercentage');
    const symbol = CURRENCY_SYMBOLS[state.currency];
    
    // Update progress bar color
    if (budgetPercentage >= 90) {
        budgetFill.style.background = 'linear-gradient(90deg, #ef4444 0%, #dc2626 100%)';
    } else if (budgetPercentage >= 70) {
        budgetFill.style.background = 'linear-gradient(90deg, #f59e0b 0%, #d97706 100%)';
    } else {
        budgetFill.style.background = 'linear-gradient(90deg, #10b981 0%, #059669 100%)';
    }
    
    // Update percentage display
    if (budgetPercentageEl) {
        budgetPercentageEl.textContent = Math.min(budgetPercentage, 100).toFixed(1) + '%';
    }
    
    // Show warnings
    if (budgetPercentage > 100) {
        const excess = (expense - state.budgetLimit).toFixed(2);
        warningEl.innerHTML = `<span class="warning-icon">🚨</span> <strong>Budget Exceeded!</strong> You have gone over budget by ${symbol}${excess}`;
        warningEl.className = 'budget-warning show danger';
    } else if (budgetPercentage >= 90) {
        const remaining = (state.budgetLimit - expense).toFixed(2);
        warningEl.innerHTML = `<span class="warning-icon">⚠️</span> <strong>Warning!</strong> Only ${symbol}${remaining} left in your budget`;
        warningEl.className = 'budget-warning show danger';
    } else if (budgetPercentage >= 70) {
        const remaining = (state.budgetLimit - expense).toFixed(2);
        warningEl.innerHTML = `<span class="warning-icon">⚡</span> <strong>Caution!</strong> You've used 70% of your budget. ${symbol}${remaining} remaining`;
        warningEl.className = 'budget-warning show warning';
    } else {
        warningEl.classList.remove('show');
    }
}

// ============================================
// BUDGET MANAGEMENT
// ============================================

function saveBudgetLimit() {
    const input = document.getElementById('budgetLimitInput');
    const limit = parseFloat(input.value);

    if (!limit || limit <= 0) {
        showNotification('Please enter a valid budget limit', 'warning');
        return;
    }

    state.budgetLimit = limit;
    saveState();
    updateBudgetStatus();
    checkBudgetWarning();
    showNotification(`Budget limit updated to ${CURRENCY_SYMBOLS[state.currency]}${limit.toFixed(2)}`, 'success');
    input.value = '';
}

function updateSettingsDisplay() {
    document.getElementById('budgetLimitInput').value = state.budgetLimit;
}

// ============================================
// CHARTS & ANALYTICS
// ============================================

const chartInstances = {};

function renderCharts() {
    const chartType = state.chartType;

    renderCategoryChart(chartType);
    renderIncomeExpenseChart();
    renderMonthlyChart();
    updateAnalyticsStats();
}

function renderCategoryChart(type) {
    const expenses = state.transactions.filter(t => t.type === 'expense');
    const income = state.transactions.filter(t => t.type === 'income');
    
    const expenseCategoryData = {};
    const incomeCategoryData = {};

    expenses.forEach(trans => {
        expenseCategoryData[trans.category] = (expenseCategoryData[trans.category] || 0) + trans.amount;
    });

    income.forEach(trans => {
        incomeCategoryData[trans.category] = (incomeCategoryData[trans.category] || 0) + trans.amount;
    });

    const allCategories = [...new Set([...Object.keys(expenseCategoryData), ...Object.keys(incomeCategoryData)])];
    const expenseData = allCategories.map(cat => expenseCategoryData[cat] || 0);
    const incomeData = allCategories.map(cat => incomeCategoryData[cat] || 0);

    destroyChart('categoryChart');

    const ctx = document.getElementById('categoryChart').getContext('2d');
    
    let config;
    
    if (type === 'pie' || type === 'doughnut') {
        // For pie/doughnut, show expense vs income ratio
        const totalExpense = expenseData.reduce((a, b) => a + b, 0);
        const totalIncome = incomeData.reduce((a, b) => a + b, 0);
        
        config = {
            type: type,
            data: {
                labels: ['Total Expenses', 'Total Income'],
                datasets: [{
                    label: 'Financial Overview',
                    data: [totalExpense, totalIncome],
                    backgroundColor: [
                        'rgba(239, 68, 68, 0.8)',
                        'rgba(16, 185, 129, 0.8)'
                    ],
                    borderColor: [
                        'rgba(239, 68, 68, 1)',
                        'rgba(16, 185, 129, 1)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        };
    } else {
        // For bar/line, show category breakdown for both
        config = {
            type: type,
            data: {
                labels: allCategories,
                datasets: [
                    {
                        label: 'Expenses by Category',
                        data: expenseData,
                        backgroundColor: 'rgba(239, 68, 68, 0.8)',
                        borderColor: 'rgba(239, 68, 68, 1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: type === 'line'
                    },
                    {
                        label: 'Income by Category',
                        data: incomeData,
                        backgroundColor: 'rgba(16, 185, 129, 0.8)',
                        borderColor: 'rgba(16, 185, 129, 1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: type === 'line'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        };
    }

    chartInstances.categoryChart = new Chart(ctx, config);
}

function renderIncomeExpenseChart() {
    const income = state.transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = state.transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    destroyChart('incomeExpenseChart');

    const ctx = document.getElementById('incomeExpenseChart').getContext('2d');
    
    chartInstances.incomeExpenseChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Income', 'Expenses', 'Net Balance'],
            datasets: [{
                label: 'Amount',
                data: [income, expense, income - expense],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(59, 130, 246, 0.8)'
                ],
                borderColor: [
                    'rgba(16, 185, 129, 1)',
                    'rgba(239, 68, 68, 1)',
                    'rgba(59, 130, 246, 1)'
                ],
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function updateAnalyticsStats() {
    const income = state.transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = state.transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const netSavings = income - expense;
    const savingsPercentage = income > 0 ? ((netSavings / income) * 100).toFixed(1) : 0;
    const spendingPercentage = income > 0 ? ((expense / income) * 100).toFixed(1) : 0;
    
    const symbol = CURRENCY_SYMBOLS[state.currency];

    // Update analytics cards if they exist
    const analyticsIncome = document.getElementById('analyticsTotalIncome');
    const analyticsExpense = document.getElementById('analyticsTotalExpense');
    const analyticsSavings = document.getElementById('analyticsNetSavings');
    const analyticsSpending = document.getElementById('analyticsSpendingPercentage');
    const analyticsSavingsPercentage = document.getElementById('analyticsSavingsPercentage');

    if (analyticsIncome) {
        analyticsIncome.textContent = symbol + income.toFixed(2);
    }
    if (analyticsExpense) {
        analyticsExpense.textContent = symbol + expense.toFixed(2);
    }
    if (analyticsSavings) {
        analyticsSavings.textContent = symbol + netSavings.toFixed(2);
        analyticsSavings.style.color = netSavings >= 0 ? 'var(--color-income)' : 'var(--color-expense)';
    }

    // Update dashboard percentages
    document.getElementById('savingsPercentage').textContent = savingsPercentage + '%';
    document.getElementById('spendingPercentage').textContent = spendingPercentage + '%';
}

function renderMonthlyChart() {
    const monthlyData = {};
    const today = new Date();

    // Get last 12 months
    for (let i = 11; i >= 0; i--) {
        const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const key = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
        monthlyData[key] = { income: 0, expense: 0 };
    }

    state.transactions.forEach(trans => {
        const date = new Date(trans.date);
        const key = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
        
        if (monthlyData[key]) {
            if (trans.type === 'income') {
                monthlyData[key].income += trans.amount;
            } else {
                monthlyData[key].expense += trans.amount;
            }
        }
    });

    const labels = Object.keys(monthlyData);
    const incomeData = Object.values(monthlyData).map(d => d.income);
    const expenseData = Object.values(monthlyData).map(d => d.expense);

    destroyChart('monthlyChart');

    const ctx = document.getElementById('monthlyChart').getContext('2d');
    
    chartInstances.monthlyChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Income',
                    data: incomeData,
                    borderColor: 'rgba(16, 185, 129, 1)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 2
                },
                {
                    label: 'Expenses',
                    data: expenseData,
                    borderColor: 'rgba(239, 68, 68, 1)',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function changeChartType(e) {
    document.querySelectorAll('.chart-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    state.chartType = e.target.dataset.chart;
    saveState();

    renderCharts();
}

function destroyChart(chartId) {
    if (chartInstances[chartId]) {
        chartInstances[chartId].destroy();
        delete chartInstances[chartId];
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function setDefaultDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').value = today;
}

function getCategoryEmoji(category) {
    const emojiMap = {
        'Food': '🍔',
        'Shopping': '🛍️',
        'Transport': '🚗',
        'Bills': '📄',
        'Education': '📚',
        'Entertainment': '🎬',
        'Health': '🏥',
        'Salary': '💵',
        'Freelance': '💼',
        'Investment': '📈',
        'Gift': '🎁',
        'Other': '📌'
    };
    return emojiMap[category] || '📌';
}

function showNotification(message, type = 'success', duration = 3000) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const iconMap = {
        'success': '✅',
        'error': '❌',
        'warning': '⚠️',
        'info': 'ℹ️'
    };

    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${iconMap[type]}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;

    container.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);

    // Auto remove
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// ============================================
// DATA MANAGEMENT
// ============================================

function saveState() {
    localStorage.setItem('expenseTrackerState', JSON.stringify(state));
}

function loadState() {
    const saved = localStorage.getItem('expenseTrackerState');
    if (saved) {
        state = JSON.parse(saved);
    }
    
    // Set default values for missing properties
    if (!state.transactions) state.transactions = [];
    if (!state.currency) state.currency = 'PKR';
    if (!state.budgetLimit) state.budgetLimit = 5000;
    if (state.isDarkMode === undefined) state.isDarkMode = false;
    if (!state.chartType) state.chartType = 'pie';
}

function exportData() {
    const dataStr = JSON.stringify(state, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `expense-tracker-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showNotification('Data exported successfully! Check your downloads folder.', 'success');
}

function clearAllData() {
    showConfirmationDialog(
        '🗑️ Clear All Data?',
        'This will permanently delete all your transactions and reset all settings. This action CANNOT be undone!',
        () => {
            state.transactions = [];
            state.budgetLimit = 5000;
            state.currency = 'PKR';
            state.isDarkMode = false;
            state.chartType = 'pie';
            
            localStorage.clear();
            showNotification('All data cleared. Reloading...', 'warning');
            setTimeout(() => location.reload(), 1500);
        }
    );
}
