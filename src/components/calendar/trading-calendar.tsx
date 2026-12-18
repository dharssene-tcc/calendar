import type { CalendarRef } from "@fullcalendar/react";

import { Calendar } from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import themePlugin from "@fullcalendar/react/themes/monarch";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { formatDate } from "./utils";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/purple.css";
import { CalendarControls } from "./calendar-control";
import { DayCellContent } from "./daily-cell-content";

type TradingCalendarProps = {
  businessUnitId: string;
  managementId: string;
};

const navButtonClassName =
  "grid size-9 cursor-pointer place-items-center rounded-full border border-[#1261d6] text-[#1261d6] hover:bg-[#eff5ff]";

type DraftState = {
  viewKey: string;
  values: Record<string, number>;
  selectedDates: string[];
  valueInput: string;
  inputError: string;
};

function createEmptyDraft(viewKey: string): DraftState {
  return {
    viewKey,
    values: {},
    selectedDates: [],
    valueInput: "",
    inputError: "",
  };
}

export function TradingCalendar({
  businessUnitId,
  managementId,
}: TradingCalendarProps) {
  const calendarRef = useRef<CalendarRef | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);

  const [currentYear, setCurrentYear] = useState(() =>
    new Date().getFullYear(),
  );
  const [currentMonth, setCurrentMonth] = useState(
    () => new Date().getMonth() + 1,
  );

  const viewKey = `${businessUnitId}:${managementId}:${currentYear}:${currentMonth}`;
  const [draftState, setDraftState] = useState<DraftState>(() =>
    createEmptyDraft(viewKey),
  );

  const activeDraft =
    draftState.viewKey === viewKey ? draftState : createEmptyDraft(viewKey);

  const monthName = new Date(currentYear, currentMonth - 1).toLocaleString(
    "en-US",
    { month: "long" },
  );

  const monthlyTotal = 0;

  const savedValues = useMemo(() => {
    const fetchedValues: Record<string, number> = {};

    return fetchedValues;
  }, []);

  const values = useMemo(
    () => ({ ...savedValues, ...activeDraft.values }),
    [savedValues, activeDraft.values],
  );

  const handleDateSelection = (date: string, checked: boolean) => {
    setDraftState((previous) => {
      const base =
        previous.viewKey === viewKey ? previous : createEmptyDraft(viewKey);

      const selectedDates = checked
        ? base.selectedDates.includes(date)
          ? base.selectedDates
          : [...base.selectedDates, date]
        : base.selectedDates.filter((item) => item !== date);

      return {
        ...base,
        selectedDates,
      };
    });
  };

  const handleValueChange = (input: string) => {
    setDraftState((previous) => {
      const base =
        previous.viewKey === viewKey ? previous : createEmptyDraft(viewKey);

      if (input.trim() === "") {
        return {
          ...base,
          valueInput: input,
          inputError: "",
        };
      }

      const value = Number(input);

      if (!Number.isInteger(value) || ![-2, -1, 0, 1].includes(value)) {
        return {
          ...base,
          valueInput: input,
          inputError: "Only -2, -1, 0 and 1 are allowed",
        };
      }

      if (base.selectedDates.length === 0) {
        return {
          ...base,
          valueInput: input,
          inputError: "Select at least one date",
        };
      }

      const updatedValues = { ...base.values };

      base.selectedDates.forEach((date) => {
        updatedValues[date] = value;
      });

      return {
        ...base,
        valueInput: input,
        inputError: "",
        values: updatedValues,
      };
    });
  };

  const handleReset = () => {
    setDraftState(createEmptyDraft(viewKey));
  };

  const handleSubmit = () => {
    if (activeDraft.inputError) return;

    const changedEntries = Object.entries(values)
      .filter(([date, value]) => (savedValues[date] ?? 0) !== value)
      .map(([date, value]) => ({
        date,
        value,
      }));

    if (changedEntries.length === 0) return;
  };

  const renderDayCellContent = (arg: {
    date: Date;
    dayNumberText: string;
    isOther: boolean;
    isToday: boolean;
  }) => {
    const date = formatDate(arg.date);

    return (
      <DayCellContent
        date={arg.date}
        dayNumberText={arg.dayNumberText}
        value={values[date] ?? 0}
        checked={activeDraft.selectedDates.includes(date)}
        showCheckbox={isEditMode && !arg.isOther}
        isOther={arg.isOther}
        isToday={arg.isToday}
        onSelectionChange={handleDateSelection}
      />
    );
  };

  return (
    <>
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <button
          className={navButtonClassName}
          type="button"
          onClick={() => calendarRef.current?.getApi().prev()}
          aria-label="Previous month"
        >
          <ChevronLeft size={20} />
        </button>

        <h2
          className="text-center text-xl font-semibold"
          suppressHydrationWarning
        >
          {monthName} {currentYear}
        </h2>

        <button
          className={navButtonClassName}
          type="button"
          onClick={() => calendarRef.current?.getApi().next()}
          aria-label="Next month"
        >
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="px-4 pb-3">
        <Calendar
          className="w-full text-sm"
          plugins={[themePlugin, dayGridPlugin]}
          initialView="dayGridMonth"
          headerToolbar={false}
          height="auto"
          viewClass="overflow-hidden"
          dayRowClass="h-[clamp(3.5rem,9dvh,6.5rem)] flex-none!"
          dayCellClass={(info) => (info.isOther ? "bg-muted" : "bg-card")}
          dayCellTopClass="absolute! inset-0 p-0!"
          dayCellTopInnerClass="trading-day-content m-0! block! size-full! rounded-none! bg-transparent! p-0!"
          dayCellTopContent={renderDayCellContent}
          dayCellDidMount={({ el }) => {
            // FullCalendar hides the day number wrapper, which also contains our controls.
            el.querySelector(".trading-day-content")?.removeAttribute(
              "aria-hidden",
            );
          }}
          datesSet={(info) => {
            setCurrentYear(info.view.currentStart.getFullYear());
            setCurrentMonth(info.view.currentStart.getMonth() + 1);
          }}
          ref={calendarRef}
        />
      </div>

      <CalendarControls
        isEditMode={isEditMode}
        setIsEditMode={(value) => {
          setIsEditMode(value);
          setDraftState(createEmptyDraft(viewKey));
        }}
        valueInput={activeDraft.valueInput}
        inputError={activeDraft.inputError}
        isSubmitting={false}
        saveError={""}
        onValueChange={handleValueChange}
        onReset={handleReset}
        onSubmit={handleSubmit}
        monthlyTotal={monthlyTotal}
      />
    </>
  );
}

export default TradingCalendar;
