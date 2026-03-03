// History Page Logic
$(document).ready(function () {
  // Load data
  AppState.load();

  // Initialize
  updateHistoryList();

  // Filter History
  $("#filterHistoryBtn").on("click", function () {
    filterHistory();
  });
});

function updateHistoryList() {
  const transactions = AppState.expenses.sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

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
  $("#historyList").html(html);
}

function filterHistory() {
  const type = $("#historyTypeFilter").val();
  const fromDate = $("#historyDateFrom").val();
  const toDate = $("#historyDateTo").val();

  let filtered = AppState.expenses;

  if (type) {
    filtered = filtered.filter((e) => e.type === type);
  }

  if (fromDate || toDate) {
    filtered = filtered.filter((e) => {
      const eDate = new Date(e.date);
      const from = fromDate ? new Date(fromDate) : new Date(0);
      const to = toDate ? new Date(toDate) : new Date();
      return eDate >= from && eDate <= to;
    });
  }

  filtered = filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

  let html = "";
  if (filtered.length === 0) {
    html =
      '<tr><td colspan="6" class="text-center text-muted py-4">No transactions match your filters.</td></tr>';
  } else {
    filtered.forEach((t) => {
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
  $("#historyList").html(html);
}
