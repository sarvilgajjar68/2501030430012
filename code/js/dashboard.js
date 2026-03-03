// Dashboard Page Logic
$(document).ready(function () {
  // Load data
  AppState.load();

  // Initialize dashboard
  updateDashboard();
});

function updateDashboard() {
  updateSummaryCards();
  updateRecentTransactions();
  generateExpenseChart();
  generateBudgetChart();
}

function updateSummaryCards() {
  const totalIncome = AppState.getTotalIncome();
  const totalExpenses = AppState.getTotalExpenses();
  const totalBudget = AppState.getTotalBudget();
  const balance = totalIncome - totalExpenses;

  $("#totalIncome").text(Utils.formatCurrency(totalIncome));
  $("#totalExpenses").text(Utils.formatCurrency(totalExpenses));
  $("#totalBudget").text(Utils.formatCurrency(totalBudget));
  $("#balance").text(Utils.formatCurrency(balance));
}

function updateRecentTransactions() {
  const transactions = AppState.expenses
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  let html = "";
  if (transactions.length === 0) {
    html =
      '<tr><td colspan="6" class="text-center text-muted py-4">No transactions yet.</td></tr>';
  } else {
    transactions.forEach((t) => {
      const amountClass =
        t.type === "Income" ? "amount-positive" : "amount-negative";
      const sign = t.type === "Income" ? "+" : "-";
      const category = t.category || t.source;
      html += `
                <tr>
                    <td><small>${Utils.formatDate(t.date)}</small></td>
                    <td>${t.description}</td>
                    <td><span class="badge" style="background-color: ${Utils.getCategoryColor(category)}">${category}</span></td>
                    <td><small class="${t.type === "Income" ? "text-success" : "text-danger"}">${t.type}</small></td>
                    <td class="${amountClass}">${sign}${Utils.formatCurrency(t.amount)}</td>
                    <td>
                        <a href="${t.type === "Income" ? "income.html" : "expenses.html"}" class="btn btn-sm btn-primary">
                            <i class="fas fa-arrow-right"></i>
                        </a>
                    </td>
                </tr>
            `;
    });
  }
  $("#recentTransactions").html(html);
}

function generateExpenseChart() {
  const categories = [
    "Food",
    "Transport",
    "Entertainment",
    "Shopping",
    "Utilities",
    "Healthcare",
    "Education",
    "Other",
  ];
  const data = categories.map((cat) => {
    const sum = AppState.expenses
      .filter((e) => e.category === cat && (e.type === "Expense" || !e.type))
      .reduce((s, e) => s + parseFloat(e.amount || 0), 0);
    return sum;
  });

  const colors = categories.map((cat) => Utils.getCategoryColor(cat));

  if (AppState.charts.expense) {
    AppState.charts.expense.destroy();
  }

  const ctx = document.getElementById("expenseChart");
  if (ctx) {
    AppState.charts.expense = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: categories,
        datasets: [
          {
            data: data,
            backgroundColor: colors,
            borderColor: "#fff",
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: { padding: 15, font: { size: 11 } },
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return "₹" + context.parsed.y;
              },
            },
          },
        },
      },
    });
  }
}

function generateBudgetChart() {
  const budgets = AppState.budgets;
  const labels = budgets.map((b) => b.category);
  const budgetAmounts = budgets.map((b) => parseFloat(b.amount || 0));
  const spentAmounts = budgets.map((b) => {
    const spent = AppState.expenses
      .filter(
        (e) =>
          (e.category === b.category || e.source === b.category) &&
          (e.type === "Expense" || !e.type),
      )
      .reduce((s, e) => s + parseFloat(e.amount || 0), 0);
    return spent;
  });

  if (AppState.charts.budget) {
    AppState.charts.budget.destroy();
  }

  const ctx = document.getElementById("budgetChart");
  if (ctx) {
    AppState.charts.budget = new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels.length > 0 ? labels : ["No Budgets"],
        datasets: [
          {
            label: "Budget",
            data: budgetAmounts,
            backgroundColor: "#4ECDC4",
            borderRadius: 5,
          },
          {
            label: "Spent",
            data: spentAmounts,
            backgroundColor: "#FF6B6B",
            borderRadius: 5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function (value) {
                return "₹" + value;
              },
            },
          },
        },
        plugins: {
          legend: {
            position: "bottom",
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return (
                  context.dataset.label +
                  ": " +
                  Utils.formatCurrency(context.parsed.y)
                );
              },
            },
          },
        },
      },
    });
  }
}
