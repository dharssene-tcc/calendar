
import { formatDate } from './utils'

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
            className={`relative flex h-full min-h-[90px] flex-col ${
                isOther ? 'bg-gray-50' : 'bg-white'
            }`}
        >
            <div
                className={`absolute left-2 top-2 flex size-7 items-center justify-center rounded-full text-sm font-semibold ${
                    isToday
                        ? 'bg-teal-500 text-white'
                        : isOther
                            ? 'text-gray-400'
                            : 'text-gray-800'
                }`}
            >
                {dayNumberText}
            </div>

            <div
                className={`flex flex-1 items-center justify-center text-lg font-semibold ${
                    isOther ? 'text-gray-400' : 'text-gray-900'
                }`}
            >
                {value}
            </div>

            {showCheckbox && (
                <div className="absolute bottom-2 left-2">
                    <input
                        type="checkbox"
                        className="size-4 cursor-pointer accent-blue-600"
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
