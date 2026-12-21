import { createServerFn } from '@tanstack/react-start'

import {
    getBusinessUnitsService,
    getManagementsService,
    saveCalendarEntriesService,
    getCalendarEntriesService,
} from '#/api/services/service'

// Get Business Units
export const getBusinessUnits = createServerFn({
    method: 'GET',
}).handler(async () => {
    return getBusinessUnitsService()
})

// Get Managements
export const getManagements = createServerFn({
    method: 'GET',
})
    .validator((data: { business_unit_id: number }) => data)
    .handler(async ({ data }) => {
        return getManagementsService(data.business_unit_id)
    })

// Save Calendar Entries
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

        const isValid = data.entries.every(
            (entry) =>
                allowedValues.includes(entry.value) &&
                /^\d{4}-\d{2}-\d{2}$/.test(entry.date)
        )

        if (!isValid) {
            throw new Error('Invalid calendar entry')
        }

        return saveCalendarEntriesService(
            data.business_unit_id,
            data.management_id,
            data.entries
        )
    })

// Get Calendar Entries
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
        return getCalendarEntriesService(
            data.business_unit_id,
            data.management_id,
            data.year,
            data.month
        )
    })
