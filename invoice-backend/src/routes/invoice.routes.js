import express from "express";
import {
    createInvoice,
    getInvoices,
    getInvoiceById,
} from "../controllers/invoice.controller.js";

const router = express.Router();

router.post("/invoices", createInvoice);
router.get("/invoices", getInvoices);
router.get("/invoices/:id", getInvoiceById);

export default router;
