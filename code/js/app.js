// ==================== Application State ====================
const AppState = {
  expenses: [],
  budgets: [],
  charts: {},

  // Load from localStorage
  load: function () {
    const savedExpenses = localStorage.getItem("expenses");
    const savedBudgets = localStorage.getItem("budgets");
    this.expenses = savedExpenses ? JSON.parse(savedExpenses) : [];
    this.budgets = savedBudgets ? JSON.parse(savedBudgets) : [];
  },

  // Save to localStorage
  save: function () {
    localStorage.setItem("expenses", JSON.stringify(this.expenses));
    localStorage.setItem("budgets", JSON.stringify(this.budgets));
  },

  // Add expense
  addExpense: function (expense) {
    expense.id = Date.now();
    expense.date = new Date(expense.date).toISOString().split("T")[0];
    this.expenses.push(expense);
    this.save();
    return expense;
  },

  // Update expense
  updateExpense: function (id, updatedExpense) {
    const index = this.expenses.findIndex((e) => e.id === id);
    if (index !== -1) {
      updatedExpense.date = new Date(updatedExpense.date)
        .toISOString()
        .split("T")[0];
      this.expenses[index] = { ...this.expenses[index], ...updatedExpense };
      this.save();
      return true;
    }
    return false;
  },

  // Delete expense
  deleteExpense: function (id) {
    this.expenses = this.expenses.filter((e) => e.id !== id);
    this.save();
  },

  // Add budget
  addBudget: function (budget) {
    budget.id = Date.now();
    budget.createdDate = new Date().toISOString().split("T")[0];
    this.budgets.push(budget);
    this.save();
    return budget;
  },

  // Update budget
  updateBudget: function (id, amount) {
    const budget = this.budgets.find((b) => b.id === id);
    if (budget) {
      budget.amount = amount;
      this.save();
      return true;
    }
    return false;
  },

  // Delete budget
  deleteBudget: function (id) {
    this.budgets = this.budgets.filter((b) => b.id !== id);
    this.save();
  },

  // Get expenses for category
  getExpensesByCategory: function (category) {
    return category
      ? this.expenses.filter(
          (e) => e.category === category && e.type === "Expense",
        )
      : this.expenses.filter((e) => e.type === "Expense");
  },

  // Get budget for category
  getBudgetByCategory: function (category) {
    return this.budgets.find((b) => b.category === category);
  },

  // Get total expenses
  getTotalExpenses: function () {
    return this.expenses
      .filter((e) => e.type === "Expense")
      .reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
  },

  // Get total income
  getTotalIncome: function () {
    return this.expenses
      .filter((e) => e.type === "Income")
      .reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
  },

  // Get total budget
  getTotalBudget: function () {
    return this.budgets.reduce((sum, b) => sum + parseFloat(b.amount || 0), 0);
  },

  // Get expenses by date range
  getExpensesByDateRange: function (fromDate, toDate) {
    return this.expenses.filter((e) => {
      const eDate = new Date(e.date);
      const from = fromDate ? new Date(fromDate) : new Date(0);
      const to = toDate ? new Date(toDate) : new Date();
      return eDate >= from && eDate <= to;
    });
  },
};

// ==================== Utility Functions ====================
const Utils = {
  // Format currency
  formatCurrency: function (amount) {
    return "₹" + parseFloat(amount || 0).toFixed(2);
  },

  // Format date
  formatDate: function (dateString) {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  },

  // Get category color
  getCategoryColor: function (category) {
    const colors = {
      Food: "#FF6B6B",
      Transport: "#4ECDC4",
      Entertainment: "#45B7D1",
      Shopping: "#FFA07A",
      Utilities: "#98D8C8",
      Healthcare: "#F7DC6F",
      Education: "#BB8FCE",
      Other: "#85C1E2",
    };
    return colors[category] || "#95A5A6";
  },

  // Get today's date in YYYY-MM-DD format
  getTodayDate: function () {
    const today = new Date();
    return today.toISOString().split("T")[0];
  },

  // Get date X days ago
  getDateAgo: function (days) {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toISOString().split("T")[0];
  },
};

// ==================== DOM Management ====================
const DOM = {
  // Tab switching
  switchTab: function (tabName) {
    $(".tab-content").addClass("d-none");
    $("#" + tabName).removeClass("d-none");

    // Update active nav link
    $(".nav-link").removeClass("active");
    $('.nav-link[data-tab="' + tabName + '"]').addClass("active");

    // Refresh data when switching tabs
    if (tabName === "dashboard") {
      Dashboard.updateDashboard();
    } else if (tabName === "expenses") {
      Expenses.updateExpensesList();
    } else if (tabName === "budgets") {
      Budgets.updateBudgetsList();
    } else if (tabName === "reports") {
      Reports.generateReport();
    }
  },

  // Show alert
  showAlert: function (message, type = "info") {
    const alertHtml = `
            <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                <strong>${type === "success" ? "Success!" : type === "error" ? "Error!" : "Info"}</strong> ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
    $("body").prepend(alertHtml);
    setTimeout(
      () =>
        $(".alert").fadeOut(function () {
          $(this).remove();
        }),
      5000,
    );
  },

  // Clear form
  clearForm: function (formId) {
    $(`#${formId}`)[0].reset();
  },
};

// ==================== Dashboard Module ====================
const Dashboard = {
  updateDashboard: function () {
    this.updateSummaryCards();
    this.updateRecentTransactions();
    this.generateExpenseChart();
    this.generateBudgetChart();
  },

  updateSummaryCards: function () {
    const totalIncome = AppState.getTotalIncome();
    const totalExpenses = AppState.getTotalExpenses();
    const totalBudget = AppState.getTotalBudget();
    const balance = totalIncome - totalExpenses;

    $("#totalIncome").text(Utils.formatCurrency(totalIncome));
    $("#totalExpenses").text(Utils.formatCurrency(totalExpenses));
    $("#totalBudget").text(Utils.formatCurrency(totalBudget));
    $("#balance").text(Utils.formatCurrency(balance));
  },

  updateRecentTransactions: function () {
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
        html += `
                    <tr>
                        <td><small>${Utils.formatDate(t.date)}</small></td>
                        <td>${t.description}</td>
                        <td><span class="badge" style="background-color: ${Utils.getCategoryColor(t.category)}">${t.category}</span></td>
                        <td><small class="${t.type === "Income" ? "text-success" : "text-danger"}">${t.type}</small></td>
                        <td class="${amountClass}">${sign}${Utils.formatCurrency(t.amount)}</td>
                        <td>
                            <button class="btn btn-sm btn-edit me-1" onclick="Expenses.editExpense(${t.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-delete" onclick="Expenses.deleteExpense(${t.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
      });
    }
    $("#recentTransactions").html(html);
  },

  generateExpenseChart: function () {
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
      const sum = AppState.getExpensesByCategory(cat).reduce(
        (s, e) => s + parseFloat(e.amount || 0),
        0,
      );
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
                  return Utils.formatCurrency(context.parsed);
                },
              },
            },
          },
        },
      });
    }
  },

  generateBudgetChart: function () {
    const budgets = AppState.budgets;
    const labels = budgets.map((b) => b.category);
    const budgetAmounts = budgets.map((b) => parseFloat(b.amount || 0));
    const spentAmounts = budgets.map((b) => {
      const spent = AppState.getExpensesByCategory(b.category).reduce(
        (s, e) => s + parseFloat(e.amount || 0),
        0,
      );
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
                  return "$" + value;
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
  },
};

// ==================== Expenses Module ====================
const Expenses = {
  updateExpensesList: function () {
    const expenses = AppState.expenses
      .filter((e) => e.type === "Expense")
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    let html = "";
    if (expenses.length === 0) {
      html =
        '<tr><td colspan="5" class="text-center text-muted py-4">No expenses yet.</td></tr>';
    } else {
      expenses.forEach((expense) => {
        html += `
                    <tr>
                        <td><small>${Utils.formatDate(expense.date)}</small></td>
                        <td>${expense.description}</td>
                        <td><span class="badge" style="background-color: ${Utils.getCategoryColor(expense.category)}">${expense.category}</span></td>
                        <td class="amount-negative">${Utils.formatCurrency(expense.amount)}</td>
                        <td>
                            <button class="btn btn-sm btn-edit me-1" onclick="Expenses.editExpense(${expense.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-delete" onclick="Expenses.deleteExpense(${expense.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
      });
    }
    $("#expensesList").html(html);
  },

  editExpense: function (id) {
    const expense = AppState.expenses.find((e) => e.id === id);
    if (expense) {
      $("#editExpenseId").val(expense.id);
      $("#editExpenseDate").val(expense.date);
      $("#editExpenseDescription").val(expense.description);
      $("#editExpenseCategory").val(expense.category);
      $("#editExpenseAmount").val(expense.amount);
      $("#editExpenseType").val(expense.type);

      const modal = new bootstrap.Modal(
        document.getElementById("editExpenseModal"),
      );
      modal.show();
    }
  },

  deleteExpense: function (id) {
    if (confirm("Are you sure you want to delete this expense?")) {
      AppState.deleteExpense(id);
      this.updateExpensesList();
      Dashboard.updateDashboard();
      DOM.showAlert("Expense deleted successfully!", "success");
    }
  },
};

// ==================== Budgets Module ====================
const Budgets = {
  updateBudgetsList: function () {
    const budgets = AppState.budgets;
    const budgetsHtml =
      budgets.length > 0
        ? ""
        : '<div class="col-md-12"><div class="alert alert-info text-center"><i class="fas fa-info-circle me-2"></i>No budgets set yet. Click "Set Budget" to create one!</div></div>';

    let html = budgetsHtml;
    budgets.forEach((budget) => {
      const spent = AppState.getExpensesByCategory(budget.category).reduce(
        (sum, e) => sum + parseFloat(e.amount || 0),
        0,
      );
      const percentage = ((spent / budget.amount) * 100).toFixed(1);
      const progressClass =
        percentage > 100
          ? "bg-danger"
          : percentage > 80
            ? "bg-warning"
            : "bg-success";

      html += `
                <div class="col-lg-4">
                    <div class="budget-card">
                        <div class="budget-card-header">
                            <div>
                                <h5 class="budget-card-title">${budget.category}</h5>
                                <small class="text-muted">${budget.period.charAt(0).toUpperCase() + budget.period.slice(1)}</small>
                            </div>
                            <div class="dropdown">
                                <button class="btn btn-sm btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                                    <i class="fas fa-ellipsis-v"></i>
                                </button>
                                <ul class="dropdown-menu">
                                    <li><a class="dropdown-item" onclick="Budgets.editBudget(${budget.id})"><i class="fas fa-edit me-2"></i>Edit</a></li>
                                    <li><a class="dropdown-item text-danger" onclick="Budgets.deleteBudget(${budget.id})"><i class="fas fa-trash me-2"></i>Delete</a></li>
                                </ul>
                            </div>
                        </div>

                        <div class="budget-stats">
                            <div class="budget-stat">
                                <span class="budget-stat-label">Budget</span>
                                <span class="budget-stat-value">${Utils.formatCurrency(budget.amount)}</span>
                            </div>
                            <div class="budget-stat">
                                <span class="budget-stat-label">Spent</span>
                                <span class="budget-stat-value" style="color: ${spent > budget.amount ? "#dc3545" : "#198754"}">${Utils.formatCurrency(spent)}</span>
                            </div>
                        </div>

                        <div class="budget-progress">
                            <div class="progress">
                                <div class="progress-bar ${progressClass}" style="width: ${Math.min(percentage, 100)}%"></div>
                            </div>
                            <small class="text-muted">${percentage}% used</small>
                        </div>

                        <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #e9ecef;">
                            <small class="text-muted">Remaining: ${Utils.formatCurrency(Math.max(0, budget.amount - spent))}</small>
                            ${spent > budget.amount ? '<div class="alert alert-danger alert-sm mt-2 mb-0" style="padding: 0.5rem; font-size: 0.875rem;"><i class="fas fa-exclamation-circle me-1"></i>Over budget!</div>' : ""}
                        </div>
                    </div>
                </div>
            `;
    });

    if (html === budgetsHtml && budgets.length === 0) {
      $("#budgetsList").html(html);
    } else {
      $("#budgetsList").html(`<div class="row">${html}</div>`);
    }
  },

  editBudget: function (id) {
    const budget = AppState.budgets.find((b) => b.id === id);
    if (budget) {
      // For now, we'll delete and re-create since editing budget just means changing amount
      Budgets.deleteBudget(id);
      DOM.showAlert("Budget deleted. Please create a new one.", "info");
    }
  },

  deleteBudget: function (id) {
    if (confirm("Are you sure you want to delete this budget?")) {
      AppState.deleteBudget(id);
      this.updateBudgetsList();
      Dashboard.updateDashboard();
      DOM.showAlert("Budget deleted successfully!", "success");
    }
  },
};

// ==================== Reports Module ====================
const Reports = {
  generateReport: function () {
    this.generateCategoryChart();
    this.generateIncomeExpenseChart();
    this.updateReportSummary();
  },

  generateCategoryChart: function () {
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
      const sum = AppState.getExpensesByCategory(cat).reduce(
        (s, e) => s + parseFloat(e.amount || 0),
        0,
      );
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
  },

  generateIncomeExpenseChart: function () {
    const months = this.getLast6Months();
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
          return expenseMonth === month && e.type === "Expense";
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
  },

  getLast6Months: function () {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      months.push(
        date.toLocaleString("en-US", { year: "numeric", month: "2-digit" }),
      );
    }
    return months;
  },

  updateReportSummary: function () {
    const totalIncome = AppState.getTotalIncome();
    const totalExpenses = AppState.getTotalExpenses();
    const balance = totalIncome - totalExpenses;
    const avgExpense =
      AppState.expenses.filter((e) => e.type === "Expense").length > 0
        ? totalExpenses /
          AppState.expenses.filter((e) => e.type === "Expense").length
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
  },
};

// ==================== Event Handlers ====================
$(document).ready(function () {
  // Load data
  AppState.load();

  // Initialize
  Dashboard.updateDashboard();

  // Set today's date as default in date inputs
  const today = Utils.getTodayDate();
  $("#expenseDate").val(today);

  // Remove nav-link click handler to allow default navigation

  // Add Expense
  $("#saveExpenseBtn").on("click", function () {
    const expense = {
      date: $("#expenseDate").val(),
      description: $("#expenseDescription").val(),
      category: $("#expenseCategory").val(),
      amount: $("#expenseAmount").val(),
      type: $("#expenseType").val(),
    };

    if (
      !expense.date ||
      !expense.description ||
      !expense.category ||
      !expense.amount
    ) {
      DOM.showAlert("Please fill all fields", "error");
      return;
    }

    AppState.addExpense(expense);
    bootstrap.Modal.getInstance(
      document.getElementById("addExpenseModal"),
    ).hide();
    DOM.clearForm("addExpenseForm");
    $("#expenseDate").val(today);

    Dashboard.updateDashboard();
    Expenses.updateExpensesList();
    DOM.showAlert("Expense added successfully!", "success");
  });

  // Update Expense
  $("#updateExpenseBtn").on("click", function () {
    const id = parseInt($("#editExpenseId").val());
    const updatedExpense = {
      date: $("#editExpenseDate").val(),
      description: $("#editExpenseDescription").val(),
      category: $("#editExpenseCategory").val(),
      amount: $("#editExpenseAmount").val(),
      type: $("#editExpenseType").val(),
    };

    if (
      !updatedExpense.date ||
      !updatedExpense.description ||
      !updatedExpense.category ||
      !updatedExpense.amount
    ) {
      DOM.showAlert("Please fill all fields", "error");
      return;
    }

    if (AppState.updateExpense(id, updatedExpense)) {
      bootstrap.Modal.getInstance(
        document.getElementById("editExpenseModal"),
      ).hide();
      Dashboard.updateDashboard();
      Expenses.updateExpensesList();
      Reports.generateReport();
      DOM.showAlert("Expense updated successfully!", "success");
    }
  });

  // Add Budget
  $("#saveBudgetBtn").on("click", function () {
    const category = $("#budgetCategory").val();
    const amount = $("#budgetAmount").val();
    const period = $("#budgetPeriod").val();

    // Check if budget already exists for this category
    if (AppState.getBudgetByCategory(category)) {
      DOM.showAlert("Budget already exists for " + category, "error");
      return;
    }

    if (!category || !amount || !period) {
      DOM.showAlert("Please fill all fields", "error");
      return;
    }

    AppState.addBudget({
      category: category,
      amount: amount,
      period: period,
    });

    bootstrap.Modal.getInstance(
      document.getElementById("addBudgetModal"),
    ).hide();
    DOM.clearForm("addBudgetForm");

    Dashboard.updateDashboard();
    Budgets.updateBudgetsList();
    DOM.showAlert("Budget added successfully!", "success");
  });

  // Filter Expenses
  $("#filterExpensesBtn").on("click", function () {
    const category = $("#expenseCategoryFilter").val();
    const fromDate = $("#expenseDateFrom").val();
    const toDate = $("#expenseDateTo").val();

    let filtered = AppState.expenses.filter((e) => e.type === "Expense");

    if (category) {
      filtered = filtered.filter((e) => e.category === category);
    }

    if (fromDate || toDate) {
      filtered = filtered.filter((e) => {
        const eDate = new Date(e.date);
        const from = fromDate ? new Date(fromDate) : new Date(0);
        const to = toDate ? new Date(toDate) : new Date();
        return eDate >= from && eDate <= to;
      });
    }

    let html = "";
    if (filtered.length === 0) {
      html =
        '<tr><td colspan="5" class="text-center text-muted py-4">No expenses match your filters.</td></tr>';
    } else {
      filtered.forEach((expense) => {
        html += `
                    <tr>
                        <td><small>${Utils.formatDate(expense.date)}</small></td>
                        <td>${expense.description}</td>
                        <td><span class="badge" style="background-color: ${Utils.getCategoryColor(expense.category)}">${expense.category}</span></td>
                        <td class="amount-negative">${Utils.formatCurrency(expense.amount)}</td>
                        <td>
                            <button class="btn btn-sm btn-edit me-1" onclick="Expenses.editExpense(${expense.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-delete" onclick="Expenses.deleteExpense(${expense.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
      });
    }
    $("#expensesList").html(html);
  });

  // Report Period Change
  $("#reportPeriod").on("change", function () {
    Reports.generateReport();
  });

  // Generate Report
  $("#generateReportBtn").on("click", function () {
    DOM.showAlert("Report generated successfully!", "success");
  });

  // Modal reset handling
  $("#addExpenseModal").on("hidden.bs.modal", function () {
    DOM.clearForm("addExpenseForm");
    $("#expenseDate").val(today);
  });

  $("#addBudgetModal").on("hidden.bs.modal", function () {
    DOM.clearForm("addBudgetForm");
  });
});

// MOCK DATA FOR DEMO PURPOSES
(function addMockDataIfEmpty() {
  if (!localStorage.getItem("transactions")) {
    const mockTransactions = [
      {
        id: 1,
        date: "2026-03-01",
        description: "Salary",
        category: "Salary",
        type: "Income",
        amount: 50000,
      },
      {
        id: 2,
        date: "2026-03-02",
        description: "Groceries",
        category: "Food",
        type: "Expense",
        amount: 2500,
      },
      {
        id: 3,
        date: "2026-03-02",
        description: "Freelance Project",
        category: "Freelance",
        type: "Income",
        amount: 12000,
      },
      {
        id: 4,
        date: "2026-03-03",
        description: "Electricity Bill",
        category: "Utilities",
        type: "Expense",
        amount: 1800,
      },
      {
        id: 5,
        date: "2026-03-03",
        description: "Movie",
        category: "Entertainment",
        type: "Expense",
        amount: 600,
      },
      {
        id: 6,
        date: "2026-03-04",
        description: "Interest",
        category: "Investment",
        type: "Income",
        amount: 900,
      },
      {
        id: 7,
        date: "2026-03-04",
        description: "Dining Out",
        category: "Food",
        type: "Expense",
        amount: 1200,
      },
    ];
    localStorage.setItem("transactions", JSON.stringify(mockTransactions));
  }
  if (!localStorage.getItem("budgets")) {
    const mockBudgets = [
      { id: 1, category: "Food", amount: 5000 },
      { id: 2, category: "Utilities", amount: 3000 },
      { id: 3, category: "Entertainment", amount: 2000 },
    ];
    localStorage.setItem("budgets", JSON.stringify(mockBudgets));
  }
})();
