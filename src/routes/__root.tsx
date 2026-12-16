import {
    HeadContent,
    Scripts,
    createRootRoute,
} from '@tanstack/react-router'

import appCss from '../styles.css?url'

import Header from '#/components/Header'
import Sidebar from '#/components/Sidebar'
import TradingCalendar from '#/components/calendar/TradingCalendar'
import QueryProvider from '#/components/QueryProvider'
import { useState } from 'react'

export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: 'utf-8' },
            {
                name: 'viewport',
                content: 'width=device-width, initial-scale=1',
            },
            {
                title: 'TanStack Start Starter',
            },
        ],
        links: [
            {
                rel: 'stylesheet',
                href: appCss,
            },
        ],
    }),
    shellComponent: RootDocument,
    component: RootLayout,
})

function RootLayout() {

    const [businessUnitId, setBusinessUnitId] = useState('')
    const [managementId, setManagementId] = useState('')    
    return (
        <QueryProvider>
            <div className="app-shell">
                <Header />

                <div className="app-content">
                    <aside className="app-sidebar">
                        <Sidebar
                            businessUnitId={businessUnitId}
                            setBusinessUnitId={setBusinessUnitId}
                            managementId={managementId}
                            setManagementId={setManagementId}
                        />
                    </aside>

                    <main className="app-main">
                        <TradingCalendar
                            businessUnitId={businessUnitId}
                            managementId={managementId}
                        />
                    </main>
                </div>
            </div>
        </QueryProvider>
    )
}

function RootDocument({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <HeadContent />
            </head>
            <body>
                {children}

                <Scripts />
            </body>
        </html>
    )
}
