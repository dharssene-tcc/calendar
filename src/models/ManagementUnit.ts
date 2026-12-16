import { sequelize } from "#/config/database";
import { DataTypes } from "sequelize";

export const Management = sequelize.define(
    'Management',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        business_unit_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        tableName: 'managements',
        timestamps: false,
    }
)