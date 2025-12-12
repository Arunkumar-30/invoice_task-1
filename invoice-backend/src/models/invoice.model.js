const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    return sequelize.define(
        "Invoice",
        {
            id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
            invoiceNo: { type: DataTypes.STRING, allowNull: false, unique: true },
            invoiceDate: { type: DataTypes.DATEONLY, allowNull: false },
            customerId: { type: DataTypes.INTEGER },
            customerName: { type: DataTypes.STRING },
            customerAddress: { type: DataTypes.TEXT },
            customerMobile: { type: DataTypes.STRING },
            paymentMode: { type: DataTypes.STRING },

            totals: { type: DataTypes.JSON } // subtotal, discounts, taxes, grand total
        },
        { tableName: "invoices", timestamps: true }
    );
};
