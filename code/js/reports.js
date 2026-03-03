// Reports Page Logic
$(document).ready(function () {
  // Load data
  AppState.load();

  // Initialize
  generateReport();

  // Report Period Change
  $("#reportPeriod").on("change", function () {
    generateReport();
  });

  // Generate Report
  $("#generateReportBtn").on("click", function () {
    generateReport();
    DOM.showAlert("Report generated successfully!", "success");
  });
});

function generateReport() {
  generateCategoryChart();
  generateIncomeExpenseChart();
  updateReportSummary();
}

function generateCategoryChart() {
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

  if (AppState.charts.category) {
    AppState.charts.category.destroy();
  }

  const ctx = document.getElementById("categoryChart");
  if (ctx) {
    AppState.charts.category = new Chart(ctx, {
      type: "pie",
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
            position: "right",
            labels: { padding: 15, font: { size: 11 } },
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return Utils.formatCurrency(context.parsed);
              },
            },
          },
        },
      },
    });
  }
}

function generateIncomeExpenseChart() {
  const months = getLast6Months();
  const incomeData = months.map((month) => {
    const income = AppState.expenses
      .filter((e) => {
        const expenseMonth = new Date(e.date).toLocaleString("en-US", {
          year: "numeric",
          month: "2-digit",
        });
        return expenseMonth === month && e.type === "Income";
      })
      .reduce((s, e) => s + parseFloat(e.amount || 0), 0);
    return income;
  });

  const expenseData = months.map((month) => {
    const expenses = AppState.expenses
      .filter((e) => {
        const expenseMonth = new Date(e.date).toLocaleString("en-US", {
          year: "numeric",
          month: "2-digit",
        });
        return expenseMonth === month && (e.type === "Expense" || !e.type);
      })
      .reduce((s, e) => s + parseFloat(e.amount || 0), 0);
    return expenses;
  });

  const monthLabels = months.map((month) => {
    const date = new Date(month + "-01");
    return date.toLocaleString("en-US", { month: "short" });
  });

  if (AppState.charts.incomeExpense) {
    AppState.charts.incomeExpense.destroy();
  }

  const ctx = document.getElementById("IncomeExpenseChart");
  if (ctx) {
    AppState.charts.incomeExpense = new Chart(ctx, {
      type: "line",
      data: {
        labels: monthLabels,
        datasets: [
          {
            label: "Income",
            data: incomeData,
            borderColor: "#198754",
            backgroundColor: "rgba(25, 135, 84, 0.1)",
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: "#198754",
          },
          {
            label: "Expenses",
            data: expenseData,
            borderColor: "#dc3545",
            backgroundColor: "rgba(220, 53, 69, 0.1)",
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: "#dc3545",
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

function getLast6Months() {
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    months.push(
      date.toLocaleString("en-US", { year: "numeric", month: "2-digit" }),
    );
  }
  return months;
}

function updateReportSummary() {
  const totalIncome = AppState.getTotalIncome();
  const totalExpenses = AppState.getTotalExpenses();
  const balance = totalIncome - totalExpenses;
  const avgExpense =
    AppState.expenses.filter((e) => e.type === "Expense" || !e.type).length > 0
      ? totalExpenses /
        AppState.expenses.filter((e) => e.type === "Expense" || !e.type).length
      : 0;

  const html = `
        <div class="col-md-3">
            <h6 class="text-muted mb-2">Total Income</h6>
            <h3 class="text-success">${Utils.formatCurrency(totalIncome)}</h3>
        </div>
        <div class="col-md-3">
            <h6 class="text-muted mb-2">Total Expenses</h6>
            <h3 class="text-danger">${Utils.formatCurrency(totalExpenses)}</h3>
        </div>
        <div class="col-md-3">
            <h6 class="text-muted mb-2">Balance</h6>
            <h3 style="color: ${balance >= 0 ? "#198754" : "#dc3545"}">${Utils.formatCurrency(balance)}</h3>
        </div>
        <div class="col-md-3">
            <h6 class="text-muted mb-2">Avg. Expense</h6>
            <h3>${Utils.formatCurrency(avgExpense)}</h3>
        </div>
    `;
  $("#reportSummary").html(html);
}
