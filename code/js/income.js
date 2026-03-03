// Income Page Logic
$(document).ready(function () {
  // Load data
  AppState.load();

  // Set today's date
  const today = Utils.getTodayDate();
  $("#incomeDate").val(today);

  // Initialize
  updateIncomeList();
  updateTotalIncome();

  // Save Income
  $("#saveIncomeBtn").on("click", function () {
    const income = {
      date: $("#incomeDate").val(),
      description: $("#incomeDescription").val(),
      source: $("#incomeSource").val(),
      amount: $("#incomeAmount").val(),
      type: "Income",
    };

    if (
      !income.date ||
      !income.description ||
      !income.source ||
      !income.amount
    ) {
      DOM.showAlert("Please fill all fields", "error");
      return;
    }

    AppState.addExpense(income);
    bootstrap.Modal.getInstance(
      document.getElementById("addIncomeModal"),
    ).hide();
    DOM.clearForm("addIncomeForm");
    $("#incomeDate").val(today);

    updateIncomeList();
    updateTotalIncome();
    DOM.showAlert("Income added successfully!", "success");
  });

  // Update Income
  $("#updateIncomeBtn").on("click", function () {
    const id = parseInt($("#editIncomeId").val());
    const updatedIncome = {
      date: $("#editIncomeDate").val(),
      description: $("#editIncomeDescription").val(),
      source: $("#editIncomeSource").val(),
      amount: $("#editIncomeAmount").val(),
      type: "Income",
    };

    if (
      !updatedIncome.date ||
      !updatedIncome.description ||
      !updatedIncome.source ||
      !updatedIncome.amount
    ) {
      DOM.showAlert("Please fill all fields", "error");
      return;
    }

    if (AppState.updateExpense(id, updatedIncome)) {
      bootstrap.Modal.getInstance(
        document.getElementById("editIncomeModal"),
      ).hide();
      updateIncomeList();
      updateTotalIncome();
      DOM.showAlert("Income updated successfully!", "success");
    }
  });

  // Modal reset
  $("#addIncomeModal").on("hidden.bs.modal", function () {
    DOM.clearForm("addIncomeForm");
    $("#incomeDate").val(today);
  });
});

function updateTotalIncome() {
  const totalIncome = AppState.getTotalIncome();
  $("#totalIncome").text(Utils.formatCurrency(totalIncome));
}

function updateIncomeList() {
  const incomes = AppState.expenses
    .filter((e) => e.type === "Income")
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  let html = "";
  if (incomes.length === 0) {
    html =
      '<tr><td colspan="5" class="text-center text-muted py-4">No income records yet.</td></tr>';
  } else {
    incomes.forEach((income) => {
      html += `
                <tr>
                    <td><small>${Utils.formatDate(income.date)}</small></td>
                    <td>${income.description}</td>
                    <td><span class="badge bg-success">${income.source}</span></td>
                    <td class="amount-positive">${Utils.formatCurrency(income.amount)}</td>
                    <td>
                        <button class="btn btn-sm btn-edit me-1" onclick="editIncome(${income.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-delete" onclick="deleteIncome(${income.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
    });
  }
  $("#incomeList").html(html);
}

function editIncome(id) {
  const income = AppState.expenses.find(
    (e) => e.id === id && e.type === "Income",
  );
  if (income) {
    $("#editIncomeId").val(income.id);
    $("#editIncomeDate").val(income.date);
    $("#editIncomeDescription").val(income.description);
    $("#editIncomeSource").val(income.source);
    $("#editIncomeAmount").val(income.amount);

    const modal = new bootstrap.Modal(
      document.getElementById("editIncomeModal"),
    );
    modal.show();
  }
}

function deleteIncome(id) {
  if (confirm("Are you sure you want to delete this income record?")) {
    AppState.deleteExpense(id);
    updateIncomeList();
    updateTotalIncome();
    DOM.showAlert("Income deleted successfully!", "success");
  }
}
