// Budgets Page Logic
$(document).ready(function () {
  // Load data
  AppState.load();

  // Initialize
  updateBudgetsList();

  // Save Budget
  $("#saveBudgetBtn").on("click", function () {
    const category = $("#budgetCategory").val();
    const amount = $("#budgetAmount").val();
    const period = $("#budgetPeriod").val();

    // Check if budget already exists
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

    updateBudgetsList();
    DOM.showAlert("Budget added successfully!", "success");
  });
});

function updateBudgetsList() {
  const budgets = AppState.budgets;
  const budgetsHtml =
    budgets.length > 0
      ? ""
      : '<div class="col-md-12"><div class="alert alert-info text-center"><i class="fas fa-info-circle me-2"></i>No budgets set yet. Click "Set Budget" to create one!</div></div>';

  let html = budgetsHtml;
  budgets.forEach((budget) => {
    const spent = AppState.expenses
      .filter(
        (e) =>
          (e.category === budget.category || e.source === budget.category) &&
          (e.type === "Expense" || !e.type),
      )
      .reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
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
                                <li><a class="dropdown-item text-danger" onclick="deleteBudget(${budget.id})"><i class="fas fa-trash me-2"></i>Delete</a></li>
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
}

function deleteBudget(id) {
  if (confirm("Are you sure you want to delete this budget?")) {
    AppState.deleteBudget(id);
    updateBudgetsList();
    DOM.showAlert("Budget deleted successfully!", "success");
  }
}
