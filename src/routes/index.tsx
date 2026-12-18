import { createFileRoute } from "@tanstack/react-router";
import TradingCalendar from "../components/calendar/trading-calendar";
import Header from "../components/header";
import Sidebar from "../components/sidebar";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Trading Days Calendar" }] }),
  component: TradingCalendarPage,
});

function TradingCalendarPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-muted">
      <Header />
      <div className="grid flex-1 grid-cols-[20rem_minmax(0,1fr)] content-start gap-4 p-4">
        <aside className="min-w-0 rounded-xl border bg-card shadow-sm">
          <Sidebar />
        </aside>
        <main className="min-w-0 rounded-xl border bg-card shadow-sm">
          <TradingCalendar businessUnitId="1" managementId="1" />
        </main>
      </div>
    </div>
  );
}
