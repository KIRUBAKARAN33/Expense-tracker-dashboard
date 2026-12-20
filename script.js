let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

const form = document.getElementById("transactionForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (!title || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid details.");
        return;
    }

    const transaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    saveAndDisplay();
    form.reset();
});

function saveAndDisplay() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    displayTransactions();
    updateSummary();
}

function displayTransactions() {
    const list = document.getElementById("transactionList");
    list.innerHTML = "";

    transactions.forEach(function(transaction) {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = transaction.title;

        const typeCell = document.createElement("td");
        typeCell.textContent = transaction.type;

        const amountCell = document.createElement("td");
        amountCell.textContent = "₹" + transaction.amount.toFixed(2);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(nameCell);
        row.appendChild(typeCell);
        row.appendChild(amountCell);
        row.appendChild(actionCell);

        list.appendChild(row);
    });
}

function updateSummary() {
    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpenses += transaction.amount;
        }
    });

    const balance = totalIncome - totalExpenses;

    document.getElementById("income").textContent =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("expenses").textContent =
        "₹" + totalExpenses.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);
}

function deleteTransaction(id) {
    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    saveAndDisplay();
}

saveAndDisplay();