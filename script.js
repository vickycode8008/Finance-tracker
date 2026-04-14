const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const errorMsg = document.getElementById('errorMsg');

// Check Local Storage
const localStorageTransactions = JSON.parse(
    localStorage.getItem('transactions')
);

let transactions =
    localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// Add Transaction
function addTransaction(e) {
    e.preventDefault();

    if (text.value.trim() === '' || amount.value.trim() === '') {
        showError('Please add a description and amount');
    } else {
        const transaction = {
            id: generateID(),
            text: text.value,
            amount: +amount.value,
            date: new Date().toLocaleDateString()
        };

        transactions.push(transaction);

        addTransactionDOM(transaction);
        updateValues();
        updateLocalStorage();

        text.value = '';
        amount.value = '';
        text.focus();
    }
}

// Show Error Message
function showError(msg) {
    errorMsg.innerText = msg;
    setTimeout(() => {
        errorMsg.innerText = '';
    }, 3000);
}

// Generate random ID
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// Add transactions to DOM list
function addTransactionDOM(transaction) {
    // Get sign
    const sign = transaction.amount < 0 ? '-' : '+';
    const typeClass = transaction.amount < 0 ? 'minus' : 'plus';

    const item = document.createElement('li');
    item.classList.add('history-item', typeClass);

    item.innerHTML = `
        <div class="item-info">
            <span class="item-text">${transaction.text}</span>
            <span class="item-date">${transaction.date || 'Just now'}</span>
        </div>
        <span class="item-amount">${sign}₹${Math.abs(
            transaction.amount
        ).toFixed(2)}</span>
        <button class="delete-btn" onclick="removeTransaction(${
            transaction.id
        })">❌</button>
    `;

    // Add to top of list
    list.prepend(item);
}

// Update the balance, income and expense
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);

    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
        -1
    ).toFixed(2);

    // Format numbers
    balance.innerText = `₹${total}`;
    money_plus.innerText = `+₹${income}`;
    money_minus.innerText = `-₹${expense}`;
    
    // Add visual styling to total based on positive/negative
    if (total < 0) {
        balance.style.background = 'linear-gradient(to right, #ef4444, #fca5a5)';
        balance.style.webkitBackgroundClip = 'text';
    } else {
        balance.style.background = 'linear-gradient(to right, #fff, #94a3b8)';
        balance.style.webkitBackgroundClip = 'text';
    }
}

// Remove transaction by ID
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    init();
}

// Update local storage transactions
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Init app
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
}

init();

form.addEventListener('submit', addTransaction);
