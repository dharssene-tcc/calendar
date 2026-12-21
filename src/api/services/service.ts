import { DataTypes, Op } from 'sequelize'
import { sequelize } from '#/config/database'

export const BusinessUnit = sequelize.define(
    'BusinessUnit',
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
    },
    {
        tableName: 'business_units',
        timestamps: false,
    }
)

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

BusinessUnit.hasMany(Management, {
    foreignKey: 'business_unit_id',
    as: 'managements',
})

Management.belongsTo(BusinessUnit, {
    foreignKey: 'business_unit_id',
    as: 'businessUnit',
})

BusinessUnit.hasMany(CalendarEntry, {
    foreignKey: 'business_unit_id',
    as: 'calendarEntries',
})

Management.hasMany(CalendarEntry, {
    foreignKey: 'management_id',
    as: 'calendarEntries',
})

CalendarEntry.belongsTo(BusinessUnit, {
    foreignKey: 'business_unit_id',
    as: 'businessUnit',
})

CalendarEntry.belongsTo(Management, {
    foreignKey: 'management_id',
    as: 'management',
})

// Get all Business Units
export const getBusinessUnitsService = async () => {
    const units = await BusinessUnit.findAll({
        attributes: ['id', 'name'],
        order: [['name', 'ASC']],
    })

    return units.map((unit) => unit.toJSON())
}

// Get Managements by Business Unit
export const getManagementsService = async (businessUnitId: number) => {
    const managements = await Management.findAll({
        attributes: ['id', 'name'],
        where: { business_unit_id: businessUnitId },
        order: [['name', 'ASC']],
    })

    return managements.map((management) => management.toJSON())
}

// Save Calendar Entries
export const saveCalendarEntriesService = async (
    businessUnitId: number,
    managementId: number,
    entries: { date: string; value: number }[]
) => {
    for (const entry of entries) {
        await CalendarEntry.upsert({
            business_unit_id: businessUnitId,
            management_id: managementId,
            date: entry.date,
            value: entry.value,
        })
    }

    return {
        success: true,
        message: 'Calendar entries saved successfully',
    }
}

// Get Calendar Entries
export const getCalendarEntriesService = async (
    businessUnitId: number,
    managementId: number,
    year: number,
    month: number
) => {
    const startDate = `${year}-${String(month).padStart(2, '0')}-01`
    const endDate = new Date(year, month, 0).toISOString().split('T')[0]

    const entries = await CalendarEntry.findAll({
        attributes: ['date', 'value'],
        where: {
            business_unit_id: businessUnitId,
            management_id: managementId,
            date: {
                [Op.between]: [startDate, endDate],
            },
        },
        order: [['date', 'ASC']],
    })

    const monthlyTotal = entries.reduce(
        (total, entry) => total + entry.getDataValue('value'),
        0
    )

    return {
        entries: entries.map((entry) => entry.toJSON()),
        monthlyTotal,
    }
}