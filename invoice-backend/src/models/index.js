import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

import CustomerModel from "./customer.model.js";
import ProductModel from "./product.model.js";
import InvoiceModel from "./invoice.model.js";
import InvoiceItemModel from "./invoiceItem.model.js";

// Initialize models
const Customer = CustomerModel(sequelize, DataTypes);
const Product = ProductModel(sequelize, DataTypes);
const Invoice = InvoiceModel(sequelize, DataTypes);
const InvoiceItem = InvoiceItemModel(sequelize, DataTypes);

// Associations
Invoice.hasMany(InvoiceItem, {
    foreignKey: "invoiceId",
    as: "items",
});
InvoiceItem.belongsTo(Invoice, {
    foreignKey: "invoiceId",
});

Product.hasMany(InvoiceItem, {
    foreignKey: "productId",
});
InvoiceItem.belongsTo(Product, {
    foreignKey: "productId",
});

export {
    sequelize,
    Customer,
    Product,
    Invoice,
    InvoiceItem,
};
