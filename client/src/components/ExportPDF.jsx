import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function ExportPDF({ expenses }) {
  const downloadPDF = () => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(20);
    doc.text("Expense Tracker Report", 14, 20);

    // Total Entries
    doc.setFontSize(12);
    doc.text(`Total Expenses: ${expenses.length}`, 14, 30);

    // Total Amount
    const totalAmount = expenses.reduce(
      (sum, expense) => sum + Number(expense.amount),
      0
    );

    // Rs. use kiya hai because ₹ default font me issue karta hai
    doc.text(`Total Amount: Rs. ${totalAmount.toFixed(2)}`, 14, 38);

    // Table
    autoTable(doc, {
      startY: 50,

      head: [["Title", "Amount", "Category", "Date"]],

      body: expenses.map((expense) => [
        expense.title,
        `Rs. ${Number(expense.amount).toFixed(2)}`,
        expense.category,
        expense.date
          ? new Date(expense.date).toLocaleDateString("en-IN")
          : "No Date",
      ]),

      styles: {
        fontSize: 10,
        cellPadding: 3,
      },

      headStyles: {
        fillColor: [13, 110, 253], // Blue Header
        textColor: [255, 255, 255],
      },

      alternateRowStyles: {
        fillColor: [245, 245, 245],
      },
    });

    doc.save("Expense_Report.pdf");
  };

  return (
    <div className="text-end mb-3">
      <button
        className="btn btn-success"
        onClick={downloadPDF}
      >
        📄 Download PDF
      </button>
    </div>
  );
}

export default ExportPDF;