import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import InvoiceForm from "./pages/InvoiceForm";
import InvoiceList from "./pages/InvoiceList";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto p-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Invoice App</h1>

          <nav className="space-x-4">
            <Link to="/" className="text-blue-600">New Invoice</Link>
            <Link to="/invoices" className="text-blue-600">Invoice List</Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<InvoiceForm />} />
          <Route path="/invoices" element={<InvoiceList />} />
        </Routes>
      </main>
    </div>
  );
}
