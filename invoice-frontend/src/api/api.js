import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export const api = axios.create({
    baseURL: API_BASE + "/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// Example endpoints:
// POST /api/sales/invoice
// GET  /api/sales/invoices?page=1&limit=10
// GET  /api/sales/invoice/:id
export async function submitInvoice(data) {
    return api.post("/sales/invoice", data);
}

export async function fetchInvoices(page = 1, limit = 10) {
    return api.get("/sales/invoices", { params: { page, limit } });
}

export async function fetchInvoiceById(id) {
    return api.get(`/sales/invoice/${id}`);
}
