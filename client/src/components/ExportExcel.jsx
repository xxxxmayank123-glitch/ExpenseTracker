import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function ExportExcel({ expenses }) {

  const exportToExcel = () => {

    const excelData = expenses.map((expense) => ({
      Title: expense.title,
      Amount: Number(expense.amount),
      Category: expense.category,
      Date: expense.date
        ? new Date(expense.date).toLocaleDateString("en-IN")
        : "No Date",
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Expenses"
    );

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }
    );

    saveAs(file, "Expense_Report.xlsx");
  };

  return (
    <div className="text-end mb-3">

      <button
        className="btn btn-success"
        onClick={exportToExcel}
      >
        📊 Export Excel
      </button>

    </div>
  );
}

export default ExportExcel;