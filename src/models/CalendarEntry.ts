
import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database' // Use the same Sequelize instance imported by your existing models

export const CalendarEntry = sequelize.define(
    'CalendarEntry',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        business_unit_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        management_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        date: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        value: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
            validate: {
                isIn: [[-2, -1, 0, 1]],
            },
        },
    },
    {
        tableName: 'calendar_entries',
        timestamps: false,
        indexes: [
            {
                unique: true,
                fields: ['business_unit_id', 'management_id', 'date'],
            },
        ],
    }
)
