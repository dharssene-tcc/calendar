import { useEffect, useRef, useState } from 'react'
import {
    useQuery,
    useMutation,
    useQueryClient,
} from '@tanstack/react-query'
import {
    getCalendarEntries,
    saveCalendarEntries,
} from '#/api/controllers/controller'
import { Calendar, type CalendarRef } from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/react/daygrid'
import themePlugin from '@fullcalendar/react/themes/monarch'
import { DayCellContent } from './daily-cell-content'
import { CalendarControls } from './calendar-control'
import { formatDate } from './utils'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import '@fullcalendar/react/skeleton.css'
import '@fullcalendar/react/themes/monarch/theme.css'
import '@fullcalendar/react/themes/monarch/palettes/purple.css'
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
    } = useQuery({
        queryKey: [
            'calendarEntries',
            businessUnitId,
            managementId,
            currentYear,
            currentMonth,
        ],
        queryFn: () =>
            getCalendarEntries({
                data: {
                    business_unit_id: Number(businessUnitId),
                    management_id: Number(managementId),
                    year: currentYear,
                    month: currentMonth,
                },
            }),
        enabled: Boolean(businessUnitId && managementId),
    })
    const monthlyTotal = calendarEntries.monthlyTotal
    const saveMutation = useMutation({
        mutationFn: (data: {
            business_unit_id: number
            management_id: number
            entries: {
                date: string
                value: number
            }[]
        }) => saveCalendarEntries({ data }),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    'calendarEntries',
                    businessUnitId,
                    managementId,
                    currentYear,
                    currentMonth,
                ],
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
        <div className="flex h-full min-h-0 flex-col bg-white">
            <div className="relative flex h-[76px] shrink-0 items-center justify-between px-7">
                <button
                    type="button"
                    onClick={() => calendarRef.current?.getApi().prev()}
                    aria-label="Previous month"
                    className="flex size-9 items-center justify-center rounded-full border-2 border-blue-600 bg-white text-blue-600 transition-colors hover:bg-blue-600 hover:text-white"
                >
                    <ChevronLeft size={22} strokeWidth={2.2} />
                </button>
                <h2 className="absolute left-1/2 -translate-x-1/2 text-center text-xl font-normal text-gray-900">
                    {monthName} {currentYear}
                </h2>
                <button
                    type="button"
                    onClick={() => calendarRef.current?.getApi().next()}
                    aria-label="Next month"
                    className="flex size-9 items-center justify-center rounded-full border-2 border-blue-600 bg-white text-blue-600 transition-colors hover:bg-blue-600 hover:text-white"
                >
                    <ChevronRight size={22} strokeWidth={2.2} />
                </button>
            </div>
            <div
                className="
                    min-h-0 flex-1 overflow-hidden px-1
                    [&_.fc]:h-full
                    [&_.fc]:font-sans
                    [&_.fc-theme-standard_td]:border-gray-200
                    [&_.fc-theme-standard_th]:border-gray-200
                    [&_.fc-scrollgrid]:border-gray-200
                    [&_.fc-col-header-cell]:bg-white
                    [&_.fc-col-header-cell]:py-2
                    [&_.fc-col-header-cell-cushion]:text-base
                    [&_.fc-col-header-cell-cushion]:font-normal
                    [&_.fc-col-header-cell-cushion]:text-gray-900
                    [&_.fc-daygrid-day]:align-top
                    [&_.fc-daygrid-day-frame]:min-h-[52px]
                    [&_.trading-day-top-inner>div]:min-h-[52px]!
                    [&_.trading-day-top-inner>div>div:first-child]:left-1
                    [&_.trading-day-top-inner>div>div:first-child]:top-1
                    [&_.trading-day-top-inner>div>div:first-child]:size-6
                    [&_.trading-day-top-inner>div>div:first-child]:text-xs
                    [&_.trading-day-top-inner>div>div:first-child]:font-normal
                    [&_.trading-day-top-inner>div>div:nth-child(2)]:text-base
                    [&_.trading-day-top-inner>div>div:nth-child(2)]:font-normal
                    [&_.fc-day-today]:bg-white!
                    [&_.fc-day-other]:bg-gray-100
                    [&_.other-month-cell_.trading-day-top-inner>div]:bg-gray-100!
                    [&_.fc-daygrid-body]:w-full
                "
            >
                <Calendar
                    plugins={[themePlugin, dayGridPlugin]}
                    initialView="dayGridMonth"
                    height="100%"
                    expandRows={true}
                    fixedWeekCount={false}
                    dayRowClass="min-h-[52px] flex-1 border-b! border-gray-200!"
                    viewClass="rounded-none! border-t-0!"
                    dayCellClass={(info) => [
                        'trading-day-cell',
                        info.isOther && 'other-month-cell',
                    ].filter(Boolean).join(' ')}
                    dayHeaderClass="calendar-day-header"
                    dayHeaderInnerClass="calendar-day-header-text"
                    dayHeaderDividerClass="border-b! border-gray-200!"
                    dayHeaderContent={(info) => info.text}
                    dayCellTopClass="trading-day-top absolute! inset-0 p-0!"
                    dayCellTopInnerClass={(info) => [
                        'trading-day-top-inner',
                        'm-0! block! size-full! rounded-none! bg-transparent! p-0!',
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
            <div className="shrink-0">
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
            {isPending && (
                <p className="px-5 pb-3 text-sm text-gray-500">
                    Loading calendar...
                </p>
            )}
            {isError && (
                <p className="px-5 pb-3 text-sm text-red-500">
                    {error.message}
                </p>
            )}
        </div>
    )
}
export default TradingCalendar