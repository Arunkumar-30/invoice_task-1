import { Invoice, InvoiceItem, sequelize } from "../models/index.js";

// CREATE INVOICE
export const createInvoice = async (req, res) => {
    const t = await sequelize.transaction();

    try {
        const data = req.body;

        // Create invoice
        const invoice = await Invoice.create(
            {
                invoiceNo: data.invoiceNo,
                invoiceDate: data.invoiceDate,
                customerId: data.customerId,
                customerName: data.customerName,
                customerAddress: data.customerAddress,
                customerMobile: data.customerMobile,
                paymentMode: data.paymentMode,
                totals: data.totals,
            },
            { transaction: t }
        );

        // Create invoice items
        for (const item of data.items) {
            await InvoiceItem.create(
                {
                    invoiceId: invoice.id,
                    productId: item.productId,
                    productName: item.productName,
                    unitPrice: item.unitPrice,
                    quantity: item.quantity,
                    discountPercent: item.discountPercent,
                    discountAmount: item.discountAmount,
                    taxPercent: item.taxPercent,
                    taxAmount: item.taxAmount,
                    lineTotal: item.lineTotal,
                },
                { transaction: t }
            );
        }

        await t.commit();
        return res.status(201).json({ success: true, invoice });
    } catch (err) {
        await t.rollback();
        console.error(err);
        return res.status(500).json({ success: false, message: err.message });
    }
};

// GET PAGINATED INVOICES
export const getInvoices = async (req, res) => {
    try {
        const page = Number(req.query.page || 1);
        const limit = Number(req.query.limit || 10);
        const offset = (page - 1) * limit;

        const { count, rows } = await Invoice.findAndCountAll({
            offset,
            limit,
            order: [["createdAt", "DESC"]],
        });

        return res.json({
            total: count,
            totalPages: Math.ceil(count / limit),
            invoices: rows,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};

// GET SINGLE INVOICE BY ID
export const getInvoiceById = async (req, res) => {
    try {
        const invoice = await Invoice.findByPk(req.params.id, {
            include: [{ model: InvoiceItem, as: "items" }],
        });

        if (!invoice) {
            return res.status(404).json({ message: "Invoice not found" });
        }

        return res.json({ invoice });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};
