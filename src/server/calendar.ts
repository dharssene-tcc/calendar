import { createServerFn } from '@tanstack/react-start'
import { CalendarEntry } from '#/models'
import { Op } from 'sequelize'

type SaveCalendarInput = {
    business_unit_id: number
    management_id: number
    entries: {
        date: string
        value: number
    }[]
}

export const saveCalendarEntries = createServerFn({
    method: 'POST',
})
    .validator((data: SaveCalendarInput) => data)
    .handler(async ({ data }) => {

        const allowedValues = [-2, -1, 0, 1]

        if (
            !data.entries.every(
                (entry) =>
                    allowedValues.includes(entry.value) &&
                    /^\d{4}-\d{2}-\d{2}$/.test(entry.date)
            )
        ) {
            throw new Error('Invalid calendar entries')
        }

        for (const entry of data.entries) {
            await CalendarEntry.upsert({
                business_unit_id: data.business_unit_id,
                management_id: data.management_id,
                date: entry.date,
                value: entry.value,
            })
        }

        return {
            success: true,
            message: 'Calendar entries saved successfully',
        }
    })

    type GetCalendarInput = {
    business_unit_id: number
    management_id: number
    year: number
    month: number
}

export const getCalendarEntries = createServerFn({
    method: 'GET',
})
    .validator((data: GetCalendarInput) => data)
    .handler(async ({ data }) => {

        const startDate = `${data.year}-${String(data.month).padStart(2, '0')}-01`

        const endDate = new Date(
            data.year,
            data.month,
            0
        ).toISOString().split('T')[0]

        const entries = await CalendarEntry.findAll({
            attributes: ['date', 'value'],
            where: {
                business_unit_id: data.business_unit_id,
                management_id: data.management_id,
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
    })

