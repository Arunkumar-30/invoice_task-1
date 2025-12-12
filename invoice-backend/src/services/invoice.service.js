const { Invoice, InvoiceItem, sequelize } = require("../models");

exports.createInvoice = async (data) => {
    const t = await sequelize.transaction();

    try {
        const invoice = await Invoice.create(
            {
                invoiceNo: data.invoiceNo,
                invoiceDate: data.invoiceDate,
                customerId: data.customerId,
                customerName: data.customerName,
                customerAddress: data.customerAddress,
                customerMobile: data.customerMobile,
                paymentMode: data.paymentMode,
                totals: data.totals
            },
            { transaction: t }
        );

        for (const item of data.items) {
            await InvoiceItem.create(
                {
                    invoiceId: invoice.id,
                    ...item
                },
                { transaction: t }
            );
        }

        await t.commit();
        return invoice;

    } catch (err) {
        await t.rollback();
        throw err;
    }
};


exports.getInvoices = async (page, limit) => {
    const offset = (page - 1) * limit;

    const { count, rows } = await Invoice.findAndCountAll({
        offset,
        limit,
        order: [["createdAt", "DESC"]]
    });

    return {
        total: count,
        totalPages: Math.ceil(count / limit),
        invoices: rows
    };
};


exports.getInvoiceById = async (id) => {
    return Invoice.findByPk(id, {
        include: [{ model: InvoiceItem, as: "items" }]
    });
};
