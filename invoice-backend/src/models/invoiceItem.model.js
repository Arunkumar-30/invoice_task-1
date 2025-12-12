const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    return sequelize.define(
        "InvoiceItem",
        {
            id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
            invoiceId: { type: DataTypes.INTEGER },
            productId: { type: DataTypes.INTEGER },
            productName: { type: DataTypes.STRING },
            unitPrice: { type: DataTypes.FLOAT },
            quantity: { type: DataTypes.INTEGER },
            discountPercent: { type: DataTypes.FLOAT },
            discountAmount: { type: DataTypes.FLOAT },
            taxPercent: { type: DataTypes.FLOAT },
            taxAmount: { type: DataTypes.FLOAT },
            lineTotal: { type: DataTypes.FLOAT }
        },
        {
            tableName: "invoice_items",
            timestamps: false
        }
    );
};
