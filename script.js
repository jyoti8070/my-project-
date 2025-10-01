const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");
const desc = document.getElementById("desc");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Update values
function updateValues() {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, val) => acc + val, 0).toFixed(2);
  const incomeTotal = amounts.filter(val => val > 0).reduce((acc, val) => acc + val, 0).toFixed(2);
  const expenseTotal = (amounts.filter(val => val < 0).reduce((acc, val) => acc + val, 0) * -1).toFixed(2);

  balance.innerText = `$${total}`;
  income.innerText = `+ $${incomeTotal}`;
  expense.innerText = `- $${expenseTotal}`;
}

// Add transaction to DOM
function addTransactionDOM(transaction) {
  const sign = transaction.amount > 0 ? "+" : "-";
  const li = document.createElement("li");
  li.innerHTML = `
    ${transaction.text} <span>${sign}$${Math.abs(transaction.amount)}</span>
    <button onclick="removeTransaction(${transaction.id})">❌</button>
  `;
  list.appendChild(li);
}

// Add new transaction
function addTransaction(e) {
  e.preventDefault();
  const transaction = {
    id: Date.now(),
    text: desc.value,
    amount: +amount.value
  };

  transactions.push(transaction);
  addTransactionDOM(transaction);
  updateValues();
  localStorage.setItem("transactions", JSON.stringify(transactions));

  desc.value = "";
  amount.value = "";
}

// Remove transaction
function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  init();
}

// Init app
function init() {
  list.innerHTML = "";
  transactions.forEach(addTransactionDOM);
  updateValues();
}

init();
form.addEventListener("submit", addTransaction);
