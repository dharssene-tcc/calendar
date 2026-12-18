import { formatDate } from "./utils";

type DayCellContentProps = {
  date: Date;
  dayNumberText: string;
  value: number;
  checked: boolean;
  showCheckbox: boolean;
  isOther: boolean;
  isToday: boolean;
  onSelectionChange: (date: string, checked: boolean) => void;
};

export function DayCellContent({
  date,
  dayNumberText,
  value,
  checked,
  showCheckbox,
  isOther,
  isToday,
  onSelectionChange,
}: DayCellContentProps) {
  const formattedDate = formatDate(date);

  return (
    <div className="grid h-full grid-rows-[1.125rem_minmax(0,1fr)_1.125rem] items-center px-2 py-0.75">
      <div
        aria-hidden="true"
        className={[
          "justify-self-start text-xs",
          isToday
            ? "grid size-4.5 place-items-center rounded-full bg-[#087f64] font-semibold text-white"
            : isOther
              ? "text-muted-foreground"
              : "text-[#164b87]",
        ].join(" ")}
      >
        {dayNumberText}
      </div>

      <div className="text-center text-sm leading-none text-foreground">
        {value}
      </div>

      {showCheckbox && (
        <input
          type="checkbox"
          aria-label={`Select ${formattedDate}`}
          className="size-4 cursor-pointer justify-self-start accent-[#0c5be2]"
          checked={checked}
          onChange={(event) =>
            onSelectionChange(formattedDate, event.target.checked)
          }
          onClick={(event) => event.stopPropagation()}
        />
      )}
    </div>
  );
}
