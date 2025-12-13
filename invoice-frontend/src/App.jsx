import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import InvoiceForm from "./pages/InvoiceForm";
import InvoiceList from "./pages/InvoiceList";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-800">Invoice App</h1>

          <nav className="flex flex-grap gap-6">
            <Link
              to="/"
              className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
            >
              New Invoice
            </Link>
            <Link
              to="/invoices"
              className="px-4 py-2 bg-green-600 text-white rounded shadow hover:bg-green-700 transition"
            >
              Invoice List
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto p-4">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <Routes>
            <Route path="/" element={<InvoiceForm />} />
            <Route path="/invoices" element={<InvoiceList />} />
          </Routes>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-200 text-center p-4 text-sm text-gray-700">
        &copy; {new Date().getFullYear()} Invoice App. All rights reserved.
      </footer>
    </div>
  );
}
