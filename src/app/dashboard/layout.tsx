'use client'

import { Zap, FileText, AlertTriangle, LogOut, Sun } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useUserStore } from '@/lib/store'
import NotificationBell from '@/components/NotificationBell'

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const router = useRouter()
    const { planTier, unsubscribe } = useUserStore()

    const navItems = [
        { name: 'Dashboard', href: '/dashboard', icon: Zap },
        { name: 'Billing', href: '/dashboard/billing', icon: FileText },
        { name: 'Support', href: '/dashboard/support', icon: AlertTriangle },
    ]

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-6 flex flex-col md:sticky md:top-0 md:h-screen">
                <div className="flex items-center gap-2 text-primary font-bold text-2xl mb-10">
                    <Sun className="w-8 h-8" />
                    <span>SunStream</span>
                </div>

                <nav className="space-y-2 flex-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${isActive
                                    ? 'bg-emerald-50 text-primary'
                                    : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                {item.name}
                            </Link>
                        )
                    })}

                    <button
                        onClick={() => { unsubscribe(); router.push('/'); }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-xl font-medium transition"
                    >
                        <LogOut className="w-5 h-5" /> Log Out
                    </button>
                </nav>

                <div className="mt-auto pt-6 border-t border-gray-100">
                    <div className="text-sm text-gray-500 mb-2">Current Plan</div>
                    <div className="font-bold text-lg text-primary">{planTier} Plan</div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-end items-center sticky top-0 z-10">
                    <NotificationBell />
                </header>

                <div className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </div>
            </main>
        </div>
    )
}
