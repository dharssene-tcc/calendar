import { sequelize } from "#/config/database";
import { DataTypes } from "sequelize";

export const BusinessUnit = sequelize.define(
    'BusinessUnit',
    {
        id:{
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    },
    {
        tableName: 'business_units',
        timestamps: false,
    }
)