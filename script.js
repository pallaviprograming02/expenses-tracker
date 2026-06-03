// Get all HTML elements we need
const expenseNameInput = document.getElementById('expenseName');
const expenseAmountInput = document.getElementById('expenseAmount');
const expenseCategorySelect = document.getElementById('expenseCategory');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const expensesList = document.getElementById('expensesList');
const totalAmount = document.getElementById('totalAmount');

// Array to store all expenses
let expenses = [];

// Load expenses from browser storage when page loads
function loadExpenses() {
    const saved = localStorage.getItem('expenses');
    if (saved) {
        expenses = JSON.parse(saved);
        displayExpenses();
    }
}

// Save expenses to browser storage
function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Add a new expense
function addExpense() {
    // Get values from input fields
    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value);
    const category = expenseCategorySelect.value;

    // Check if all fields are filled correctly
    if (!name) {
        alert('Please enter an expense name');
        return;
    }

    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    // Create a new expense object
    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category,
        date: new Date().toLocaleDateString()
    };

    // Add expense to array
    expenses.push(expense);

    // Save and refresh display
    saveExpenses();
    displayExpenses();

    // Clear input fields
    expenseNameInput.value = '';
    expenseAmountInput.value = '';
    expenseCategorySelect.value = 'Food';

    // Focus back to name input for convenience
    expenseNameInput.focus();
}

// Display all expenses in the list
function displayExpenses() {
    // Clear the list
    expensesList.innerHTML = '';

    // Check if there are any expenses
    if (expenses.length === 0) {
        expensesList.innerHTML = '<p class="empty-message">No expenses yet. Add one to get started!</p>';
        updateTotal();
        return;
    }

    // Create a list item for each expense
    expenses.forEach(expense => {
        const expenseItem = document.createElement('div');
        expenseItem.className = 'expense-item';

        expenseItem.innerHTML = `
            <div class="expense-info">
                <div class="expense-name">${expense.name}</div>
                <div class="expense-category">${expense.category} • ${expense.date}</div>
            </div>
            <div class="expense-amount">$${expense.amount.toFixed(2)}</div>
            <button class="btn-delete" onclick="deleteExpense(${expense.id})">Delete</button>
        `;

        expensesList.appendChild(expenseItem);
    });

    // Update total amount
    updateTotal();
}

// Delete a specific expense
function deleteExpense(id) {
    // Find and remove the expense with the given id
    expenses = expenses.filter(expense => expense.id !== id);

    // Save and refresh display
    saveExpenses();
    displayExpenses();
}

// Calculate and display total expenses
function updateTotal() {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    totalAmount.textContent = `$${total.toFixed(2)}`;
}

// Delete all expenses
function clearAllExpenses() {
    // Ask user for confirmation
    if (confirm('Are you sure you want to delete all expenses? This cannot be undone.')) {
        expenses = [];
        saveExpenses();
        displayExpenses();
    }
}

// Add event listeners
addBtn.addEventListener('click', addExpense);
clearBtn.addEventListener('click', clearAllExpenses);

// Allow adding expense by pressing Enter key
expenseAmountInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addExpense();
    }
});

// Load expenses when page loads
loadExpenses();
