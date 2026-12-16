import { useEffect, useRef, useState } from 'react'

import {
    useQuery,
    useMutation,
    useQueryClient,
} from '@tanstack/react-query'

import {
    calendarEntriesQuery,
    saveCalendarMutation,
} from '#/queries/queries'

import { Calendar, type CalendarRef } from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/react/daygrid'
import themePlugin from '@fullcalendar/react/themes/monarch'

import { DayCellContent } from './DayCellContent'
import { CalendarControls } from './CalendarControls'
import { formatDate } from './calendarUtils'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import '@fullcalendar/react/skeleton.css'
import '@fullcalendar/react/themes/monarch/theme.css'
import '@fullcalendar/react/themes/monarch/palettes/purple.css'

import '../../../app.css'

type TradingCalendarProps = {
    businessUnitId: string
    managementId: string
}

export function TradingCalendar({
    businessUnitId,
    managementId,
}: TradingCalendarProps) {

    const calendarRef = useRef<CalendarRef | null>(null)

    const [values, setValues] = useState<Record<string, number>>({})
    // const monthlyTotal = Object.values(values).reduce(
    //     (total, value) => total + value,
    //     0
    // )
    const [savedValues, setSavedValues] = useState<Record<string, number>>({})
    const [valueInput, setValueInput] = useState('')
    const [inputError, setInputError] = useState('')
    const [selectedDates, setSelectedDates] = useState<string[]>([])
    const [isEditMode, setIsEditMode] = useState(false)
    const queryClient = useQueryClient()

    const today = new Date()

    const [currentYear, setCurrentYear] = useState(today.getFullYear())
    const [currentMonth, setCurrentMonth] = useState(today.getMonth() + 1)

const monthName = new Date(
    currentYear,
    currentMonth - 1
).toLocaleString('en-US', { month: 'long' })

const {
    data: calendarEntries = {
        entries: [],
        monthlyTotal: 0,
    },
    isPending,
    isError,
    error,
} = useQuery(
    calendarEntriesQuery({
        business_unit_id: Number(businessUnitId),
        management_id: Number(managementId),
        year: currentYear,
        month: currentMonth,
    })
)

const monthlyTotal = calendarEntries.monthlyTotal

const saveMutation = useMutation({
    ...saveCalendarMutation(),

    onSuccess: () => {
        queryClient.invalidateQueries({
            queryKey: calendarEntriesQuery({
                business_unit_id: Number(businessUnitId),
                management_id: Number(managementId),
                year: currentYear,
                month: currentMonth,
            }).queryKey,
        })

        setIsEditMode(false)
        setSelectedDates([])
        setValueInput('')
        setInputError('')
    },
})

useEffect(() => {
    const fetchedValues: Record<string, number> = {}

    calendarEntries.entries?.forEach((entry) => {
        fetchedValues[entry.date] = entry.value
    })

    setValues(fetchedValues)
    setSavedValues(fetchedValues)
    setSelectedDates([])
}, [calendarEntries])

    const handleDateSelection = (
        date: string,
        checked: boolean
    ) => {
        setSelectedDates((previous) =>
            checked
                ? [...previous, date]
                : previous.filter((item) => item !== date)
        )
    }

    const handleValueChange = (input: string) => {
        setValueInput(input)

        if (input.trim() === '') {
            setInputError('')
            return
        }

        const value = Number(input)

        if (
            !Number.isInteger(value) ||
            ![-2, -1, 0, 1].includes(value)
        ) {
            setInputError('Only -2, -1, 0 and 1 are allowed')
            return
        }

        if (selectedDates.length === 0) {
            setInputError('Select at least one date')
            return
        }

        setValues((previous) => {
            const updated = { ...previous }

            selectedDates.forEach((date) => {
                updated[date] = value
            })

            return updated
        })

        setInputError('')
    }

    const handleReset = () => {
        setValues({ ...savedValues })
        setSelectedDates([])
        setValueInput('')
        setInputError('')
    }

const handleSubmit = () => {
    if (inputError || saveMutation.isPending) return

    const changedEntries = Object.entries(values)
        .filter(
            ([date, value]) =>
                (savedValues[date] ?? 0) !== value
        )
        .map(([date, value]) => ({
            date,
            value,
        }))

    if (changedEntries.length === 0) return

    saveMutation.mutate({
        business_unit_id: Number(businessUnitId),
        management_id: Number(managementId),
        entries: changedEntries,
    })
}

    const renderDayCellContent = (arg: {
        date: Date
        dayNumberText: string
        isOther: boolean
    }) => {
        const date = formatDate(arg.date)

        return (
            <DayCellContent
                date={arg.date}
                dayNumberText={arg.dayNumberText}
                value={values[date] ?? 0}
                checked={selectedDates.includes(date)}
                showCheckbox={isEditMode && !arg.isOther}
                isOther={arg.isOther}
                onSelectionChange={handleDateSelection}
            />
        )
    }

    return (
        <div className="trading-calendar">
            <div className="calendar-toolbar">
                <button
                    className="calendar-nav-button"
                    type="button"
                    onClick={() => calendarRef.current?.getApi().prev()}
                    aria-label="Previous month"
                >
                    <ChevronLeft size={25} strokeWidth={2.2} />
                </button>

                <h2 className="calendar-title">
                    {monthName} {currentYear}
                </h2>

                <button
                    className="calendar-nav-button"
                    type="button"
                    onClick={() => calendarRef.current?.getApi().next()}
                    aria-label="Next month"
                >
                    <ChevronRight size={25} strokeWidth={2.2} />
                </button>
            </div>

            <div className="calendar-grid">
            <Calendar
                className="calendar-widget"
                plugins={[themePlugin, dayGridPlugin]}
                initialView="dayGridMonth"
                height="100%"
                expandRows={true}
                dayCellClass={(info) => [
                    'trading-day-cell',
                    info.isOther && 'other-month-cell',
                ].filter(Boolean).join(' ')}
                dayHeaderClass="calendar-day-header"
                dayHeaderInnerClass="calendar-day-header-text"
                dayHeaderContent={(info) => info.text}
                dayCellTopClass="trading-day-top"
                dayCellTopInnerClass={(info) => [
                    'trading-day-top-inner',
                    info.isToday && 'is-today',
                ].filter(Boolean).join(' ')}
                dayCellInnerClass="trading-day-middle"
                dayCellBottomClass="trading-day-bottom"
                dayCellTopContent={renderDayCellContent}
                datesSet={(info) => {
                    setCurrentYear(info.view.currentStart.getFullYear())
                    setCurrentMonth(info.view.currentStart.getMonth() + 1)
                }}
                ref={calendarRef}
            />
            </div>

            <CalendarControls
                isEditMode={isEditMode}
                setIsEditMode={(value) => {
                    setIsEditMode(value)
                    setSelectedDates([])
                    setValueInput('')
                    setInputError('')
                }}
                valueInput={valueInput}
                inputError={inputError}
                isSubmitting={saveMutation.isPending}
                saveError={
                    saveMutation.isError
                        ? saveMutation.error.message
                        : ''
                }
                onValueChange={handleValueChange}
                onReset={handleReset}
                onSubmit={handleSubmit}
                monthlyTotal={monthlyTotal}
            />
        </div>
    )
}

export default TradingCalendar