'use client'

import { useState, useRef, useEffect } from 'react'
import { Bell, Check, X, Info, AlertTriangle, CheckCircle } from 'lucide-react'
import { useNotifications } from '@/context/NotificationContext'

export default function NotificationBell() {
    const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications()
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const getIcon = (type: string) => {
        switch (type) {
            case 'alert': return <AlertTriangle className="w-5 h-5 text-red-500" />
            case 'success': return <CheckCircle className="w-5 h-5 text-emerald-500" />
            default: return <Info className="w-5 h-5 text-blue-500" />
        }
    }

    const getBgColor = (type: string) => {
        switch (type) {
            case 'alert': return 'bg-red-50 border-red-100'
            case 'success': return 'bg-emerald-50 border-emerald-100'
            default: return 'bg-blue-50 border-blue-100'
        }
    }

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
                <Bell className="w-6 h-6 text-gray-600" />
                {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold flex items-center justify-center rounded-full border-2 border-white">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                        <h3 className="font-bold text-gray-900">Notifications</h3>
                        {unreadCount > 0 && (
                            <button
                                onClick={markAllAsRead}
                                className="text-xs font-medium text-primary hover:text-emerald-700 flex items-center gap-1"
                            >
                                <Check className="w-3 h-3" /> Mark all read
                            </button>
                        )}
                    </div>

                    <div className="max-h-[400px] overflow-y-auto">
                        {notifications.length === 0 ? (
                            <div className="p-8 text-center text-gray-500">
                                <Bell className="w-8 h-8 mx-auto mb-2 opacity-20" />
                                <p className="text-sm">No new notifications</p>
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-50">
                                {notifications.map((notif) => (
                                    <div
                                        key={notif.id}
                                        onClick={() => markAsRead(notif.id)}
                                        className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${notif.read ? 'opacity-60' : ''}`}
                                    >
                                        <div className={`flex gap-3 p-3 rounded-lg border ${getBgColor(notif.type)}`}>
                                            <div className="mt-0.5">{getIcon(notif.type)}</div>
                                            <div>
                                                <h4 className="text-sm font-bold text-gray-900">{notif.title}</h4>
                                                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{notif.message}</p>
                                                <div className="text-[10px] text-gray-400 mt-2">
                                                    {notif.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
