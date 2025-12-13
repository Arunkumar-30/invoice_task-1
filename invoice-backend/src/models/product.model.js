
import { DataTypes } from "sequelize";

export default (sequelize) => {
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
