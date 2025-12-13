import { DataTypes } from "sequelize";

export default (sequelize) => {
    return sequelize.define(
        "Customer",
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false
            },
            address: {
                type: DataTypes.TEXT
            },
            mobile: {
                type: DataTypes.STRING
            }
        },
        {
            tableName: "customers",
            timestamps: false
        }
    );
};
