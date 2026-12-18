type CalendarControlsProps = {
  isEditMode: boolean;
  setIsEditMode: (value: boolean) => void;
  valueInput: string;
  inputError: string;
  isSubmitting: boolean;
  saveError: string;
  onValueChange: (value: string) => void;
  onReset: () => void;
  onSubmit: () => void;
  monthlyTotal: number;
};

const actionButtonClassName =
  "h-10 cursor-pointer rounded-lg bg-[#087f64] px-5 text-sm font-semibold text-white hover:enabled:bg-[#066b54] disabled:cursor-default disabled:opacity-65";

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
    <div className="border-t px-4 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm font-medium whitespace-nowrap">
          <input
            type="checkbox"
            className="size-5 shrink-0 accent-[#0c5be2]"
            checked={isEditMode}
            onChange={(event) => setIsEditMode(event.target.checked)}
          />
          <span>Edit value</span>
        </label>

        <input
          type="number"
          min="-2"
          max="1"
          step="1"
          value={valueInput}
          onChange={(event) => onValueChange(event.target.value)}
          aria-label="Trading day value"
          className="h-10 w-20 rounded-lg border border-input bg-background text-center text-base"
        />

        <button
          type="button"
          onClick={onReset}
          className={actionButtonClassName}
        >
          Reset
        </button>

        <button
          type="button"
          onClick={onSubmit}
          disabled={Boolean(inputError) || isSubmitting}
          className={actionButtonClassName}
        >
          {isSubmitting ? "Saving..." : "Submit"}
        </button>
        <p className="ml-auto text-sm font-medium">
          Total Trading Days: {monthlyTotal}
        </p>
      </div>

      {saveError && <p className="mt-2 text-sm text-destructive">{saveError}</p>}
      {inputError && <p className="mt-2 text-sm text-destructive">{inputError}</p>}
    </div>
  );
}
