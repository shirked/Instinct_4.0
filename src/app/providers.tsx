'use client'

import { SimulationProvider } from '@/context/SimulationContext'
import { NotificationProvider } from '@/context/NotificationContext'

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <SimulationProvider>
            <NotificationProvider>
                {children}
            </NotificationProvider>
        </SimulationProvider>
    )
}
