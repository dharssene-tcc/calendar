
type CalendarControlsProps = {
    isEditMode: boolean
    setIsEditMode: (value: boolean) => void
    valueInput: string
    inputError: string
    isSubmitting: boolean
    saveError: string
    onValueChange: (value: string) => void
    onReset: () => void
    onSubmit: () => void
    monthlyTotal: number
}

export function CalendarControls({
    isEditMode,
    setIsEditMode,
    valueInput,
    inputError,
    isSubmitting,
    saveError,
    onValueChange,
    onReset,
    onSubmit,
    monthlyTotal,
}: CalendarControlsProps) {
    return (
        <div className="flex flex-col gap-3 border-t border-gray-200 px-5 py-4">
            <div className="flex flex-wrap items-center gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-800">
                    <input
                        type="checkbox"
                        className="size-4 cursor-pointer accent-blue-600"
                        checked={isEditMode}
                        onChange={(event) =>
                            setIsEditMode(event.target.checked)
                        }
                    />
                    <span>Edit value</span>
                </label>

                <input
                    type="number"
                    min="-2"
                    max="1"
                    step="1"
                    value={valueInput}
                    onChange={(event) =>
                        onValueChange(event.target.value)
                    }
                    aria-label="Trading day value"
                    className="h-9 w-24 rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <button
                    type="button"
                    onClick={onReset}
                    className="h-9 rounded-md bg-green-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-green-700"
                >
                    Reset
                </button>

                <button
                    type="button"
                    onClick={onSubmit}
                    disabled={Boolean(inputError) || isSubmitting}
                    className="h-9 rounded-md bg-green-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isSubmitting ? 'Saving...' : 'Submit'}
                </button>

                <p className="ml-auto text-sm font-bold text-gray-800 max-sm:ml-0">
                    Total Trading Days: {monthlyTotal}
                </p>
            </div>

            {(saveError || inputError) && (
                <div className="flex flex-col gap-1 text-sm text-red-500">
                    {saveError && <p>{saveError}</p>}
                    {inputError && <p>{inputError}</p>}
                </div>
            )}
        </div>
    )
}
