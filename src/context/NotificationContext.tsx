'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useSimulation } from './SimulationContext'

export type NotificationType = 'alert' | 'success' | 'info'

export interface Notification {
    id: string
    title: string
    message: string
    type: NotificationType
    timestamp: Date
    read: boolean
}

interface NotificationContextType {
    notifications: Notification[]
    unreadCount: number
    addNotification: (title: string, message: string, type: NotificationType) => void
    markAsRead: (id: string) => void
    markAllAsRead: () => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: ReactNode }) {
    const [notifications, setNotifications] = useState<Notification[]>([])
    const { gridStatus, batteryLevel, isDaytime } = useSimulation()

    // Helper to add notification
    const addNotification = (title: string, message: string, type: NotificationType) => {
        const newNotif: Notification = {
            id: Math.random().toString(36).substr(2, 9),
            title,
            message,
            type,
            timestamp: new Date(),
            read: false,
        }
        setNotifications((prev) => [newNotif, ...prev])
    }

    const markAsRead = (id: string) => {
        setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        )
    }

    const markAllAsRead = () => {
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    }

    const unreadCount = notifications.filter((n) => !n.read).length

    // Rule 1: Grid Outage / Low Battery Alert
    useEffect(() => {
        if (gridStatus === 'Down') {
            addNotification('Grid Outage Detected', 'The main grid is down. System switched to battery backup.', 'alert')
        }
    }, [gridStatus])

    useEffect(() => {
        if (batteryLevel < 20 && batteryLevel > 19) { // Trigger once when crossing threshold
            addNotification('Low Battery Warning', 'Battery level is below 20%. Reduce consumption to extend backup duration.', 'alert')
        }
    }, [batteryLevel])

    // Rule 2: Daily Savings Summary (Trigger when day turns to night)
    useEffect(() => {
        if (!isDaytime) {
            // Simple random savings for demo
            const saved = Math.floor(Math.random() * 50) + 20
            addNotification('Daily Summary', `You saved ₹${saved} today thanks to solar generation!`, 'success')
        }
    }, [isDaytime])

    return (
        <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markAsRead, markAllAsRead }}>
            {children}
        </NotificationContext.Provider>
    )
}

export function useNotifications() {
    const context = useContext(NotificationContext)
    if (context === undefined) {
        throw new Error('useNotifications must be used within a NotificationProvider')
    }
    return context
}
