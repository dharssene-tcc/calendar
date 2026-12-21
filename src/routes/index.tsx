import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import Header from "../components/header";
import Sidebar from "../components/sidebar";
import TradingCalendar from "../components/calendar/trading-calendar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Trading Days Calendar" }],
  }),
  component: TradingCalendarPage,
});

function TradingCalendarPage() {
  const [queryClient] = useState(() => new QueryClient());

  const [businessUnitId, setBusinessUnitId] = useState("");
  const [managementId, setManagementId] = useState("");

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col bg-muted">
        <Header />

        <div className="grid min-h-0 flex-1 grid-cols-[20rem_minmax(0,1fr)] gap-4 p-4">
          <aside className="min-w-0 rounded-xl border bg-card shadow-sm">
            <Sidebar
              businessUnitId={businessUnitId}
              setBusinessUnitId={setBusinessUnitId}
              managementId={managementId}
              setManagementId={setManagementId}
            />
          </aside>

          <main className="min-h-0 min-w-0 rounded-xl border bg-card shadow-sm">
            <TradingCalendar
              businessUnitId={businessUnitId}
              managementId={managementId}
            />
          </main>
        </div>
      </div>
    </QueryClientProvider>
  );
}