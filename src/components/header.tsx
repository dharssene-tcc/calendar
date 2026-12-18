import { InfoIcon } from "lucide-react";
import { useEffect, useState } from "react";

function getGreeting(hours: number) {
  if (hours < 12) return "GOOD MORNING";
  if (hours < 17) return "GOOD AFTERNOON";
  return "GOOD EVENING";
}

function Header() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const scheduleNextTick = () => {
      const current = new Date();
      setNow(current);
      timeout = setTimeout(
        scheduleNextTick,
        60_000 - (current.getTime() % 60_000),
      );
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        clearTimeout(timeout);
        scheduleNextTick();
      }
    };

    scheduleNextTick();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const greeting = now ? `${getGreeting(now.getHours())}, KAMALESH` : "\u00A0";

  const date = now
    ? now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "";
  const time = now
    ? now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      })
    : "";
  const formattedDateTime = now ? `${date} ${time}` : "\u00A0";

  return (
    <header className="flex items-center justify-between gap-4 bg-[#0c5be2] px-6 py-3 text-white">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold">{greeting}</h1>
        <p className="mt-1">{formattedDateTime}</p>
      </div>
      <InfoIcon className="size-8 shrink-0 cursor-pointer" aria-hidden="true" />
    </header>
  );
}

export default Header;
