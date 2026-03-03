// Expenses Page Logic
$(document).ready(function () {
  // Load data
  AppState.load();

  // Set today's date
  const today = Utils.getTodayDate();
  $("#expenseDate").val(today);

  // Initialize
  updateExpensesList();

  // Save Expense
  $("#saveExpenseBtn").on("click", function () {
    const expense = {
      date: $("#expenseDate").val(),
      description: $("#expenseDescription").val(),
      category: $("#expenseCategory").val(),
      amount: $("#expenseAmount").val(),
      type: "Expense",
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

    updateExpensesList();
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
      type: "Expense",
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
      updateExpensesList();
      DOM.showAlert("Expense updated successfully!", "success");
    }
  });

  // Filter Expenses
  $("#filterExpensesBtn").on("click", function () {
    filterExpenses();
  });

  // Modal reset
  $("#addExpenseModal").on("hidden.bs.modal", function () {
    DOM.clearForm("addExpenseForm");
    $("#expenseDate").val(today);
  });
});

function updateExpensesList() {
  const expenses = AppState.expenses
    .filter((e) => e.type === "Expense" || !e.type)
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
                        <button class="btn btn-sm btn-edit me-1" onclick="editExpense(${expense.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-delete" onclick="deleteExpense(${expense.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
    });
  }
  $("#expensesList").html(html);
}

function editExpense(id) {
  const expense = AppState.expenses.find((e) => e.id === id);
  if (expense) {
    $("#editExpenseId").val(expense.id);
    $("#editExpenseDate").val(expense.date);
    $("#editExpenseDescription").val(expense.description);
    $("#editExpenseCategory").val(expense.category);
    $("#editExpenseAmount").val(expense.amount);

    const modal = new bootstrap.Modal(
      document.getElementById("editExpenseModal"),
    );
    modal.show();
  }
}

function deleteExpense(id) {
  if (confirm("Are you sure you want to delete this expense?")) {
    AppState.deleteExpense(id);
    updateExpensesList();
    DOM.showAlert("Expense deleted successfully!", "success");
  }
}

function filterExpenses() {
  const category = $("#expenseCategoryFilter").val();
  const fromDate = $("#expenseDateFrom").val();
  const toDate = $("#expenseDateTo").val();

  let filtered = AppState.expenses.filter(
    (e) => e.type === "Expense" || !e.type,
  );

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
                        <button class="btn btn-sm btn-edit me-1" onclick="editExpense(${expense.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-delete" onclick="deleteExpense(${expense.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
    });
  }
  $("#expensesList").html(html);
}
