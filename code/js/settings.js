// Settings Page Logic
$(document).ready(function () {
  // Load data
  AppState.load();

  // Clear Data
  $("#clearDataBtn").on("click", function () {
    if (
      confirm(
        "WARNING: This will delete ALL your data permanently. Are you sure?",
      )
    ) {
      if (confirm("This action cannot be undone. Please confirm again.")) {
        localStorage.clear();
        AppState.expenses = [];
        AppState.budgets = [];
        DOM.showAlert("All data has been cleared!", "success");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 2000);
      }
    }
  });

  // Export Data
  $("#exportDataBtn").on("click", function () {
    const data = {
      expenses: AppState.expenses,
      budgets: AppState.budgets,
      exportDate: new Date().toISOString(),
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `finance-tracker-export-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    DOM.showAlert("Data exported successfully!", "success");
  });

  // Import Data
  $("#importDataBtn").on("click", function () {
    const fileInput = document.getElementById("importDataFile");
    if (!fileInput.files.length) {
      DOM.showAlert("Please select a file to import.", "error");
      return;
    }
    const file = fileInput.files[0];
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const data = JSON.parse(e.target.result);
        if (!data.expenses || !data.budgets) {
          DOM.showAlert(
            "Invalid file format. Please use a valid export file.",
            "error",
          );
          return;
        }
        localStorage.setItem("expenses", JSON.stringify(data.expenses));
        localStorage.setItem("budgets", JSON.stringify(data.budgets));
        AppState.expenses = data.expenses;
        AppState.budgets = data.budgets;
        DOM.showAlert("Data imported successfully! Reloading...", "success");
        setTimeout(() => window.location.reload(), 1500);
      } catch (err) {
        DOM.showAlert("Failed to import data. Invalid JSON file.", "error");
      }
    };
    reader.readAsText(file);
  });
});
