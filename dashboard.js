const ctx = document.getElementById("cashFlowChart");

const overlay = document.querySelector("#overlay");
const addBtn = document.querySelector("#add-transction");
const closeBtn = document.querySelector("#close-btn");

const form = document.querySelector("form");

const type = document.querySelector("#type");
const description = document.querySelector("#description");
const amount = document.querySelector("#amount");
const category = document.querySelector("#category");
const date = document.querySelector("#date");

const transactionBody = document.querySelector("#transaction-body");

const balance = document.querySelector("#balance");
const incomeTotal = document.querySelector("#income-total");
const expenseTotal = document.querySelector("#expense-total");
const transactionTotal = document.querySelector("#transaction-total");

const submitBtn = document.querySelector("#submit-btn");
const logoutBtn = document.querySelector("#logoutBtn");


if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
}


// Check if user is logged in
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const storageKey = `transactions-${currentUser.email}`;
let transactions = JSON.parse(localStorage.getItem(storageKey)) || [];


let editIndex = -1;
const search = document.querySelector("#search");

// ---------------- Overlay ----------------

const userName = document.querySelector("#userName");

userName.textContent = currentUser.name;
addBtn.addEventListener("click", () => {

    overlay.style.display = "flex";

    form.reset();

    editIndex = -1;

    submitBtn.value = "Add Transaction";

});

closeBtn.addEventListener("click", () => {

    overlay.style.display = "none";

});

// ---------------- Chart ----------------

const chart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: [],
        datasets: [
            {
                label: "Income",
                data: [],
                backgroundColor: "#22c55e"
            },
            {
                label: "Expense",
                data: [],
                backgroundColor: "#ef4444"
            }
        ]
    },
  options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
        legend: {
            labels: {
                color: "#222"
            }
        }
    },

        scales: {
    x: {
        ticks: {
            color: "#222"
        },
        grid: {
            color: "rgba(0,0,0,0.1)"
        }
    },
    y: {
        beginAtZero: true,
        ticks: {
            color: "#222"
        },
        grid: {
            color: "rgba(0,0,0,0.1)"
        }
    }
}
    }
});
function updateChartTheme() {

    const isDark = document.body.classList.contains("dark-theme");

    chart.options.plugins.legend.labels.color = isDark ? "#fff" : "#222";

    chart.options.scales.x.ticks.color = isDark ? "#fff" : "#222";
    chart.options.scales.y.ticks.color = isDark ? "#fff" : "#222";

    chart.options.scales.x.grid.color = isDark
        ? "rgba(255,255,255,0.1)"
        : "rgba(0,0,0,0.1)";

    chart.options.scales.y.grid.color = isDark
        ? "rgba(255,255,255,0.1)"
        : "rgba(0,0,0,0.1)";

    chart.update();
}



// ---------------- Submit ----------------

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const transaction = {

        type: type.value,
        description: description.value,
        amount: Number(amount.value),
        date: date.value,
        category: category.value

    };

    if (editIndex === -1) {

        transactions.push(transaction);

    } else {

        transactions[editIndex] = transaction;

        editIndex = -1;

        submitBtn.value = "Add Transaction";

    }

    localStorage.setItem(
        storageKey,
        JSON.stringify(transactions)
    );
    renderTable();
    updateChart();
    updateCards();

    form.reset();

    overlay.style.display = "none";

});

// ---------------- Table ----------------

function renderTable(data = transactions) {

    transactionBody.innerHTML = "";

    data.forEach((transaction, index) => {

        transactionBody.innerHTML += `
            <tr>
                <td>${transaction.date}</td>
                <td>${transaction.description}</td>
                <td>${transaction.category}</td>
                <td>${transaction.type}</td>
                <td>₹${transaction.amount}</td>

                <td>
                    <button onclick="editTransaction(${transactions.indexOf(transaction)})">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button onclick="deleteTransaction(${transactions.indexOf(transaction)})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });

}
// ---------------- Edit ----------------

function editTransaction(index) {

    const transaction = transactions[index];

    type.value = transaction.type;
    description.value = transaction.description;
    amount.value = transaction.amount;
    date.value = transaction.date;
    category.value = transaction.category;

    editIndex = index;

    submitBtn.value = "Update Transaction";

    overlay.style.display = "flex";

}

// ---------------- Delete ----------------

function deleteTransaction(index) {

    transactions.splice(index, 1);

    localStorage.setItem(
        storageKey,
        JSON.stringify(transactions)
    );
    renderTable();
    updateChart();
    updateCards();

}

// ---------------- Chart ----------------

function updateChart() {

    let chartData = {};

    transactions.forEach((transaction) => {

        if (!chartData[transaction.date]) {

            chartData[transaction.date] = {

                income: 0,
                expense: 0

            };

        }

        if (transaction.type === "income") {

            chartData[transaction.date].income += transaction.amount;

        } else {

            chartData[transaction.date].expense += transaction.amount;

        }

    });
    

    const labels = Object.keys(chartData).sort();

    const incomeData = labels.map(date => chartData[date].income);

    const expenseData = labels.map(date => chartData[date].expense);

    chart.data.labels = labels;
    chart.data.datasets[0].data = incomeData;
    chart.data.datasets[1].data = expenseData;

    chart.update();

}

// ---------------- Cards ----------------

function updateCards() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((transaction) => {

        if (transaction.type === "income") {

            totalIncome += transaction.amount;

        } else {

            totalExpense += transaction.amount;

        }

    });

    const currentBalance = totalIncome - totalExpense;

    incomeTotal.textContent = `₹${totalIncome}`;
    expenseTotal.textContent = `₹${totalExpense}`;
    balance.textContent = `₹${currentBalance}`;
    transactionTotal.textContent = transactions.length;

}

search.addEventListener("input", () => {

    const keyword = search.value.toLowerCase();

    const filteredTransactions = transactions.filter((transaction) => {

        return (
            transaction.description.toLowerCase().includes(keyword) ||
            transaction.category.toLowerCase().includes(keyword) ||
            transaction.type.toLowerCase().includes(keyword) ||
            transaction.date.includes(keyword)
        );

    });

    renderTable(filteredTransactions);

});

// ---------------- Initial Load ----------------

logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("currentUser");
    localStorage.removeItem("isLoggedIn");

    window.location.href = "index.html";

});

themeBtn.addEventListener("click",()=>{

    

    document.body.classList.toggle("dark-theme");

    if(document.body.classList.contains("dark-theme")){

        localStorage.setItem("theme","dark");

        themeBtn.textContent="☀️ Light Mode";

    }
    else{

        localStorage.setItem("theme","light");

        themeBtn.textContent="🌙 Dark Mode";

    }
    updateChartTheme();

});

renderTable();
updateChart();
updateCards();
