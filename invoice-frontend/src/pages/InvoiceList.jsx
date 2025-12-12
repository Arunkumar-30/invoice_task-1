import React, { useEffect, useState } from "react";
import { fetchInvoices, fetchInvoiceById } from "../api/api";

export default function InvoiceList() {
  const [page, setPage] = useState(1);
  const [invoices, setInvoices] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  async function load() {
    try {
      const res = await fetchInvoices(page, 10);
      const data = res.data;
      setInvoices(data.invoices || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch invoices (check backend).");
    }
  }

  useEffect(() => { load(); }, [page]);

async function viewInvoice(id) {
  try {
    // Fetch invoice from API
    const resp = await fetchInvoiceById(id);
    const invoice = resp?.data?.invoice;

    if (!invoice) {
      alert("Invoice not found.");
      return;
    }

    setSelectedInvoice(invoice);

    // Open popup window
    const printWindow = window.open("", "_blank", "width=900,height=700");

    if (!printWindow) {
      alert("Popup blocked! Please allow popups for this site.");
      return;
    }

    // Generate printable HTML
    const html = generatePrintHtml(invoice);

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();

    // Optional: trigger print
    printWindow.focus();
    printWindow.print();

  } catch (err) {
    console.error(err);
    alert("Failed to fetch invoice.");
  }
}



function generatePrintHtml(inv) {
  const items = inv?.items || [];
  const totals = inv?.totals || {};

  const itemsHtml = items.map(it => `
    <tr>
      <td>${it?.productName || ""}</td>
      <td style="text-align:right">${(it?.unitPrice ?? 0).toFixed(2)}</td>
      <td style="text-align:right">${it?.quantity ?? 0}</td>
      <td style="text-align:right">${it?.discountPercent ?? 0}</td>
      <td style="text-align:right">${(it?.discountAmount ?? 0).toFixed(2)}</td>
      <td style="text-align:right">${it?.taxPercent ?? 0}</td>
      <td style="text-align:right">${(it?.taxAmount ?? 0).toFixed(2)}</td>
      <td style="text-align:right">${(it?.lineTotal ?? 0).toFixed(2)}</td>
    </tr>
  `).join("");

  return `
    <html>
      <head>
        <title>Invoice ${inv?.invoiceNo || ""}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          table { border-collapse: collapse; width: 100%; margin-top: 10px; }
          th, td { border: 1px solid #000; padding: 6px; text-align: left; }
          th { background-color: #f0f0f0; }
          h2, h3 { margin: 0 0 10px 0; }
        </style>
      </head>
      <body>
        <h2>Invoice - ${inv?.invoiceNo || ""}</h2>
        <div><strong>Customer:</strong> ${inv?.customerName || ""}</div>
        <div><strong>Date:</strong> ${inv?.invoiceDate || ""}</div>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Unit</th>
              <th>Qty</th>
              <th>Disc %</th>
              <th>Disc</th>
              <th>Tax %</th>
              <th>Tax</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
        </table>
        <h3 style="margin-top:10px">Grand Total: ${(totals?.grandTotal ?? 0).toFixed(2)}</h3>
      </body>
    </html>
  `;
}






  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">Invoices</h2>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 text-left">Invoice No</th>
            <th className="p-2 text-left">Customer</th>
            <th className="p-2 text-left">Date</th>
            <th className="p-2 text-right">Total</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map(inv => (
            <tr className="border-b" key={inv.id}>
              <td className="p-2">{inv.invoiceNo}</td>
              <td className="p-2">{inv.customerName}</td>
              <td className="p-2">{inv.invoiceDate}</td>
              <td className="p-2 text-right">{(inv.totals?.grandTotal || 0).toFixed(2)}</td>
              <td className="p-2">
                <button onClick={() => viewInvoice(inv.id)} className="px-2 py-1 border rounded">View & Print</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 flex justify-between items-center">
        <div>Page {page} / {totalPages}</div>
        <div className="space-x-2">
          <button disabled={page<=1} onClick={() => setPage(p => p-1)} className="px-3 py-1 border rounded">Prev</button>
          <button disabled={page>=totalPages} onClick={() => setPage(p => p+1)} className="px-3 py-1 border rounded">Next</button>
        </div>
      </div>
    </div>
  );
}
