const invoiceService = require("../services/invoice.service");

exports.createInvoice = async (req, res) => {
    try {
        const invoice = await invoiceService.createInvoice(req.body);
        return res.status(201).json({ success: true, invoice });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: err.message });
    }
};

exports.getInvoices = async (req, res) => {
    try {
        const page = Number(req.query.page || 1);
        const limit = Number(req.query.limit || 10);

        const data = await invoiceService.getInvoices(page, limit);
        return res.json(data);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};

exports.getInvoiceById = async (req, res) => {
    try {
        const invoice = await invoiceService.getInvoiceById(req.params.id);

        if (!invoice)
            return res.status(404).json({ message: "Invoice not found" });

        return res.json({ invoice });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};
