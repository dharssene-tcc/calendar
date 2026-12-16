
import { queryOptions, mutationOptions } from '@tanstack/react-query'

import {
    getBusinessUnits,
    getManagements,
} from '#/server/dropdown'

import {
    getCalendarEntries,
    saveCalendarEntries,
} from '#/server/calendar'

// Types
type ManagementQueryInput = {
    business_unit_id: number
}

type CalendarQueryInput = {
    business_unit_id: number
    management_id: number
    year: number
    month: number
}

type CalendarSaveInput = {
    business_unit_id: number
    management_id: number
    entries: {
        date: string
        value: number
    }[]
}

export const businessUnitsQuery = () =>
    queryOptions({
        queryKey: ['businessUnits'],
        queryFn: () => getBusinessUnits(),
    })

export const managementUnitsQuery = (businessUnitId: string) =>
    queryOptions({
        queryKey: ['managementUnits', businessUnitId],
        queryFn: () =>
            getManagements({
                data: {
                    business_unit_id: Number(businessUnitId),
                } satisfies ManagementQueryInput,
            }),
        enabled: Boolean(businessUnitId),
    })

export const calendarEntriesQuery = (input: CalendarQueryInput) =>
    queryOptions({
        queryKey: [
            'calendarEntries',
            input.business_unit_id,
            input.management_id,
            input.year,
            input.month,
        ],
        queryFn: () =>
            getCalendarEntries({
                data: input,
            }),
        enabled: Boolean(
            input.business_unit_id && input.management_id
        ),
    })

export const saveCalendarMutation = () =>
    mutationOptions({
        mutationFn: (input: CalendarSaveInput) =>
            saveCalendarEntries({
                data: input,
            }),
    })
