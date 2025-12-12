const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    return sequelize.define(
        "Product",
        {
            id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
            name: { type: DataTypes.STRING, allowNull: false },
            unitPrice: { type: DataTypes.FLOAT, allowNull: false }
        },
        { tableName: "products", timestamps: false }
    );
};
