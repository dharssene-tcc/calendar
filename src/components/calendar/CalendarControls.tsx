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
        <div className="calendar-controls">
            <div className="calendar-actions">
                <label className="edit-value-label">
                    <input
                        type="checkbox"
                        className="edit-value-checkbox"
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
                    className="value-input"
                />

                <button
                    type="button"
                    onClick={onReset}
                    className="calendar-action-button reset-button"
                >
                    Reset
                </button>

                <button
                    type="button"
                    onClick={onSubmit}
                    disabled={Boolean(inputError) || isSubmitting}
                    className="calendar-action-button submit-button"
                >
                    {isSubmitting ? 'Saving...' : 'Submit'}
                </button>
                <p className="trading-total">
                    Total Trading Days: {monthlyTotal}
                </p>
            </div>

            <div className="calendar-feedback">
            {saveError && (
                <p className="text-red-500">{saveError}</p>
            )}

            {inputError && (
                <p className="text-red-500">{inputError}</p>
            )}
            </div>
        </div>
    )
}