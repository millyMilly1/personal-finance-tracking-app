// Array to hold expenses (loaded from localStorage)
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Get DOM elements
const form = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const totalSpent = document.getElementById('total-spent');

// Function to render expenses in the table
function renderExpenses() {
    expenseList.innerHTML = ''; // Clear table
    let total = 0;
    
    expenses.forEach((expense, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${expense.description}</td>
            <td>₦${expense.amount}</td>
            <td>${expense.category}</td>
            <td>
                <button onclick="editExpense(${index})">Edit</button>
                <button onclick="deleteExpense(${index})">Delete</button>
            </td>
        `;
        expenseList.appendChild(row);
        total += parseFloat(expense.amount);
    });
    
    totalSpent.textContent = `Total Spent: ₦${total.toFixed(2)}`;
}

// Save expenses to localStorage
function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Add or Update expense on form submit
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const description = document.getElementById('description').value;
    const amount = document.getElementById('amount').value;
    const category = document.getElementById('category').value;
    
    const editingIndex = form.dataset.editingIndex;
    
    if (editingIndex !== undefined) {
        // Update existing
        expenses[editingIndex] = { description, amount, category };
        form.removeAttribute('data-editing-index');
        form.querySelector('button').textContent = 'Add Expense';
    } else {
        // Create new
        expenses.push({ description, amount, category });
    }
    
    saveExpenses();
    renderExpenses();
    form.reset();
});

// Edit expense
function editExpense(index) {
    const expense = expenses[index];
    document.getElementById('description').value = expense.description;
    document.getElementById('amount').value = expense.amount;
    document.getElementById('category').value = expense.category;
    
    form.dataset.editingIndex = index;
    form.querySelector('button').textContent = 'Update Expense';
}

// Delete expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    saveExpenses();
    renderExpenses();
}

// Initial render
renderExpenses();