const sequelize = require("../config/db");

const CustomerModel = require("./customer.model");
const ProductModel = require("./product.model");
const InvoiceModel = require("./invoice.model");
const InvoiceItemModel = require("./invoiceItem.model");

const Customer = CustomerModel(sequelize);
const Product = ProductModel(sequelize);
const Invoice = InvoiceModel(sequelize);
const InvoiceItem = InvoiceItemModel(sequelize);

// Associations
Invoice.hasMany(InvoiceItem, { foreignKey: "invoiceId", as: "items" });
InvoiceItem.belongsTo(Invoice, { foreignKey: "invoiceId" });

module.exports = {
    sequelize,
    Customer,
    Product,
    Invoice,
    InvoiceItem
};
