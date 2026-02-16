const balance = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const list = document.getElementById("list");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
  const amount = +document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  if (amount <= 0) return alert("Enter valid amount");

  const transaction = {
    amount,
    category
  };

  transactions.push(transaction);
  updateLocalStorage();
  updateUI();

  document.getElementById("amount").value = "";
}

function updateUI() {
  list.innerHTML = "";

  let income = 0;
  let expense = 0;

  transactions.forEach(t => {
    const li = document.createElement("li");
    const sign = t.category === "income" ? "+" : "-";
    li.classList.add(sign === "+" ? "plus" : "minus");

    li.innerHTML = `
      ${t.category.toUpperCase()}
      <span>${sign}₹${t.amount}</span>
    `;

    list.appendChild(li);

    if (sign === "+") income += t.amount;
    else expense += t.amount;
  });

  balance.innerText = `₹${income - expense}`;
  incomeEl.innerText = `₹${income}`;
  expenseEl.innerText = `₹${expense}`;
}

function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

updateUI();
