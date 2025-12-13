import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export const api = axios.create({
    baseURL: API_BASE + "/api",
    headers: {
        "Content-Type": "application/json",
    },
});

export async function submitInvoice(data) {
    return api.post("/sales/invoices", data);
}

export async function fetchInvoices(page = 1, limit = 10) {
    return api.get("/sales/invoices", { params: { page, limit } });
}

export async function fetchInvoiceById(id) {
    return api.get(`/sales/invoices/${id}`);
}


export async function fetchCustomers() {
    return api.get("/customers");
}

export async function fetchProducts() {
    return api.get("/products");
}   