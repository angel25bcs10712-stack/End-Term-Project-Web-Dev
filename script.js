// ===== DOM Elements =====
const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

// ===== Local Storage =====
const localStorageTransactions =
  JSON.parse(localStorage.getItem("transactions"));

let transactions =
  localStorage.getItem("transactions") !== null
    ? localStorageTransactions
    : [];

// ===== Add Transaction =====
function addTransaction(e) {
  e.preventDefault();

  if (text.value.trim() === "" || amount.value.trim() === "") {
    alert("Please enter text and amount");
    return;
  }

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: +amount.value,
  };

  transactions.push(transaction);
  updateLocalStorage();
  Init();

  text.value = "";
  amount.value = "";
}

function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";
  const item = document.createElement("li");

  item.classList.add(transaction.amount < 0 ? "minus" : "plus");
  item.setAttribute("data-id", transaction.id);

  item.innerHTML = `
    ${transaction.text}
    <span>${sign}${Math.abs(transaction.amount)}</span>
    <button class="delete-btn">x</button>
  `;

  list.appendChild(item);
}

// ===== Update Balance =====
function updateValues() {
  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((a, b) => a + b, 0).toFixed(2);
  const income = amounts
    .filter(v => v > 0)
    .reduce((a, b) => a + b, 0)
    .toFixed(2);
  const expense = (
    amounts.filter(v => v < 0).reduce((a, b) => a + b, 0) * -1
  ).toFixed(2);

  balance.innerText = `$${total}`;
  money_plus.innerText = `$${income}`;
  money_minus.innerText = `$${expense}`;
}


list.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    const id = +e.target.parentElement.getAttribute("data-id");
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    Init();
  }
});

// ===== Local Storage =====
function updateLocalStorage() {
  localStorage.setItem(
    "transactions",
    JSON.stringify(transactions)
  );
}


function Init() {
  list.innerHTML = "";

  if (transactions.length === 0) {
    list.innerHTML = "<p>No transactions yet</p>";
  }

  transactions.forEach(addTransactionDOM);
  updateValues();
}


document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    form.reset();
  }
});

Init();
form.addEventListener("submit", addTransaction);
// ===== Dark Mode Toggle =====
const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  themeBtn.innerText = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

