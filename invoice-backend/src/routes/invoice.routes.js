const express = require("express");
const router = express.Router();

const invoiceController = require("../controllers/invoice.controller");

router.post("/invoice", invoiceController.createInvoice);
router.get("/invoices", invoiceController.getInvoices);
router.get("/invoice/:id", invoiceController.getInvoiceById);

module.exports = router;
