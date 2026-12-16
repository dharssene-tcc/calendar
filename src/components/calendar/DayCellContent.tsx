import { formatDate } from './calendarUtils'

type DayCellContentProps = {
    date: Date
    dayNumberText: string
    value: number
    checked: boolean
    showCheckbox: boolean
    isOther: boolean
    onSelectionChange: (date: string, checked: boolean) => void
}

export function DayCellContent({
    date,
    dayNumberText,
    value,
    checked,
    showCheckbox,
    isOther,
    onSelectionChange,
}: DayCellContentProps) {
    const formattedDate = formatDate(date)
    const isToday = formattedDate === formatDate(new Date())

    return (
        <div
            className={[
                'trading-day-content',
                isToday && 'is-today',
                isOther && 'is-other-month',
            ].filter(Boolean).join(' ')}
        >
            <div
                className={[
                    'trading-day-date',
                    isToday && 'is-today',
                    isOther && 'is-other-month',
                ].filter(Boolean).join(' ')}
            >
                {dayNumberText}
            </div>

            <div className="trading-day-value">
                {value}
            </div>

            {showCheckbox && (
                <div className="trading-day-checkbox">
                    <input
                        type="checkbox"
                        checked={checked}
                        onChange={(event) =>
                            onSelectionChange(
                                formattedDate,
                                event.target.checked
                            )
                        }
                        onClick={(event) => event.stopPropagation()}
                    />
                </div>
            )}
        </div>
    )
}