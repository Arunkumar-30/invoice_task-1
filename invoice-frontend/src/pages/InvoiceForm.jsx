import React, { useState, useEffect, useMemo } from "react";
import dayjs from "dayjs";
import InvoiceRow from "../components/InvoiceRow";
import TotalSummary from "../components/TotalSummary";
import { submitInvoice } from "../api/api";

// --------- Demo data (in real app these come from backend) ----------
const demoCustomers = [
  { id: 1, name: "ABC Traders", address: "1, MG Road, Mumbai", mobile: "9999999991" },
  { id: 2, name: "XYZ Enterprises", address: "22, Park Street, Kolkata", mobile: "9999999992" },
];

const demoProducts = [
  { id: 1, name: "Product A", unitPrice: 100 },
  { id: 2, name: "Product B", unitPrice: 250 },
  { id: 3, name: "Product C", unitPrice: 500 },
];
// --------------------------------------------------------------------

function genInvoiceNumber() {
  // Simple auto-increment based on localStorage for demo
  const key = "lastInvoiceNo";
  const last = parseInt(localStorage.getItem(key) || "0", 10) + 1;
  localStorage.setItem(key, last);
  return `INV${String(last).padStart(3, "0")}`;
}

export default function InvoiceForm() {
  const [invoiceNo] = useState(genInvoiceNumber);
  const [invoiceDate, setInvoiceDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [customers] = useState(demoCustomers);
  const [products] = useState(demoProducts);

  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0].id);
  const selectedCustomer = customers.find(c => c.id === Number(selectedCustomerId)) || {};

  const [paymentMode, setPaymentMode] = useState("Cash");

  const emptyRow = () => ({
    id: Date.now() + Math.random(),
    productId: products[0].id,
    unitPrice: products[0].unitPrice,
    quantity: 1,
    discountPercent: 0,
    taxPercent: 0,
  });

  const [rows, setRows] = useState([emptyRow()]);

  useEffect(() => {
    // if product list changes, sync defaults
    setRows(prev => prev.map(r => {
      const p = products.find(pp => pp.id === r.productId);
      return { ...r, unitPrice: p ? p.unitPrice : r.unitPrice };
    }));
  }, [products]);

  function addRow() {
    setRows(r => [...r, emptyRow()]);
  }

  function deleteRow(id) {
    setRows(r => r.filter(row => row.id !== id));
  }

  function updateRow(id, patch) {
    setRows(r => r.map(row => row.id === id ? { ...row, ...patch } : row));
  }

  // calculations per row
  function calcLine(row) {
    const qty = Number(row.quantity) || 0;
    const unit = Number(row.unitPrice) || 0;
    const discountPct = Number(row.discountPercent) || 0;
    const taxPct = Number(row.taxPercent) || 0;

    const gross = unit * qty;
    const discountAmount = (discountPct / 100) * gross;
    const taxable = gross - discountAmount;
    const taxAmount = (taxPct / 100) * taxable;
    const lineTotal = taxable + taxAmount;

    return {
      gross,
      discountAmount,
      taxable,
      taxAmount,
      lineTotal
    };
  }

  // totals computed with useMemo
  const totals = useMemo(() => {
    let subtotal = 0;
    let totalDiscount = 0;
    let totalTax = 0;

    rows.forEach(row => {
      const { discountAmount, taxAmount, lineTotal, gross } = calcLine(row);
      subtotal += gross;
      totalDiscount += discountAmount;
      totalTax += taxAmount;
    });

    const grandTotal = subtotal - totalDiscount + totalTax;
    const roundOff = Math.round(grandTotal) - grandTotal;
    const netAmount = Math.round(grandTotal);

    return {
      subtotal,
      totalDiscount,
      totalTax,
      grandTotal,
      roundOff,
      netAmount
    };
  }, [rows]);

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      invoiceNo,
      invoiceDate,
      customerId: selectedCustomer.id,
      customerName: selectedCustomer.name,
      customerAddress: selectedCustomer.address,
      customerMobile: selectedCustomer.mobile,
      paymentMode,
      items: rows.map(r => {
        const product = products.find(p => p.id === r.productId);
        const { discountAmount, taxAmount, lineTotal } = calcLine(r);
        return {
          productId: r.productId,
          productName: product?.name || "",
          unitPrice: Number(r.unitPrice),
          quantity: Number(r.quantity),
          discountPercent: Number(r.discountPercent),
          discountAmount,
          taxPercent: Number(r.taxPercent),
          taxAmount,
          lineTotal
        };
      }),
      totals
    };

    try {
      const resp = await submitInvoice(payload);
      alert("Invoice submitted successfully!");
      // after success, maybe redirect to list
      window.location.href = "/invoices";
    } catch (err) {
      console.error(err);
      alert("Failed to submit invoice (check backend).");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded shadow">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Invoice No</label>
          <input readOnly value={invoiceNo} className="mt-1 block w-full border rounded p-2 bg-gray-100" />
        </div>
        <div>
          <label className="block text-sm font-medium">Invoice Date</label>
          <input type="date" value={invoiceDate} onChange={e => setInvoiceDate(e.target.value)} className="mt-1 block w-full border rounded p-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Customer</label>
          <select value={selectedCustomerId} onChange={e => setSelectedCustomerId(e.target.value)} className="mt-1 block w-full border rounded p-2">
            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Customer Mobile</label>
          <input readOnly value={selectedCustomer.mobile || ""} className="mt-1 block w-full border rounded p-2 bg-gray-100" />
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-medium">Customer Address</label>
          <textarea readOnly value={selectedCustomer.address || ""} className="mt-1 block w-full border rounded p-2 bg-gray-100" rows={2} />
        </div>

        <div>
          <label className="block text-sm font-medium">Payment Mode</label>
          <select value={paymentMode} onChange={e => setPaymentMode(e.target.value)} className="mt-1 block w-full border rounded p-2">
            <option>Cash</option>
            <option>UPI</option>
            <option>Card</option>
            <option>Credit</option>
          </select>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Invoice Items</h3>
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 text-left">Product</th>
                <th className="p-2 text-right">Unit Price</th>
                <th className="p-2 text-right">Quantity</th>
                <th className="p-2 text-right">Discount %</th>
                <th className="p-2 text-right">Discount Price</th>
                <th className="p-2 text-right">Tax %</th>
                <th className="p-2 text-right">Tax Price</th>
                <th className="p-2 text-right">Line Total</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <InvoiceRow
                  key={row.id}
                  row={row}
                  products={products}
                  onChange={(patch) => {
                    // product selection must update unitPrice when product changed
                    if (patch.productId) {
                      const p = products.find(pp => pp.id === Number(patch.productId));
                      patch.unitPrice = p ? p.unitPrice : row.unitPrice;
                    }
                    updateRow(row.id, patch);
                  }}
                  onDelete={() => deleteRow(row.id)}
                  calcLine={() => calcLine(row)}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex justify-between items-center">
          <button type="button" onClick={addRow} className="px-4 py-2 bg-blue-600 text-white rounded">Add Row</button>

          <div className="w-1/3">
            <TotalSummary totals={totals} />
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button type="button" onClick={() => window.location.href = "/invoices"} className="px-4 py-2 border rounded">Cancel</button>
        <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded">Submit Invoice</button>
      </div>
    </form>
  );
}
