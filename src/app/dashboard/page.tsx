'use client'

import { useEffect, useState } from 'react'
import { useUserStore } from '@/lib/store'
import { useSimulation } from '@/context/SimulationContext'
import { useRouter } from 'next/navigation'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Battery, AlertTriangle, Leaf, DollarSign, TrendingUp } from 'lucide-react'
import WeatherWidget from '@/components/WeatherWidget'

export default function Dashboard() {
    const router = useRouter()
    const { isSubscribed } = useUserStore()
    const { solarGeneration, gridConsumption, batteryLevel, discomStatus } = useSimulation()

    // Private Route Protection
    useEffect(() => {
        if (!isSubscribed) {
            router.push('/')
        }
    }, [isSubscribed, router])

    // Data History for Chart
    const [dataHistory, setDataHistory] = useState<{ time: string; solar: number; grid: number }[]>([])

    // Initialize with some mock history
    useEffect(() => {
        const initialData = Array.from({ length: 20 }, (_, i) => ({
            time: `${i}:00`,
            solar: Math.random() * 5,
            grid: Math.random() * 3,
        }))
        setDataHistory(initialData)
    }, [])

    // Update history with live data
    useEffect(() => {
        setDataHistory(prev => {
            const newPoint = {
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                solar: solarGeneration,
                grid: gridConsumption
            }
            const newHistory = [...prev, newPoint]
            if (newHistory.length > 24) newHistory.shift() // Keep last 24 points for demo (simulating "hours" or just points)
            return newHistory
        })
    }, [solarGeneration, gridConsumption])

    // Mock Stats
    const [savings, setSavings] = useState(12450)
    const [co2, setCo2] = useState(145)

    useEffect(() => {
        // Increment stats slowly
        const interval = setInterval(() => {
            setSavings(s => s + Math.random() * 0.5)
            setCo2(c => c + Math.random() * 0.01)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    if (!isSubscribed) return null

    return (
        <div>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <div className="flex items-center gap-4">
                    <div className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${discomStatus === 'Approved' ? 'bg-green-100 text-green-700' :
                        discomStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                        }`}>
                        <div className={`w-2 h-2 rounded-full ${discomStatus === 'Approved' ? 'bg-green-500' :
                            discomStatus === 'Pending' ? 'bg-yellow-500' :
                                'bg-blue-500'
                            }`} />
                        Net-Metering: {discomStatus}
                    </div>
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
                        JD
                    </div>
                </div>
            </header>

            {/* Impact Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-primary text-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
                    <div>
                        <div className="text-emerald-100 mb-1">Total Savings</div>
                        <div className="text-3xl font-bold">₹{savings.toFixed(2)}</div>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-white" />
                    </div>
                </div>
                <div className="bg-emerald-800 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
                    <div>
                        <div className="text-emerald-100 mb-1">CO2 Offset</div>
                        <div className="text-3xl font-bold">{co2.toFixed(2)} kg</div>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <Leaf className="w-6 h-6 text-white" />
                    </div>
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold">Energy Overview (24h)</h2>
                        <div className="flex gap-4 text-sm">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary" /> Solar</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-gray-400" /> Grid</div>
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={dataHistory}>
                                <defs>
                                    <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#059669" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorGrid" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#9ca3af" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#9ca3af" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                                <Tooltip />
                                <Area type="monotone" dataKey="solar" stroke="#059669" strokeWidth={2} fillOpacity={1} fill="url(#colorSolar)" />
                                <Area type="monotone" dataKey="grid" stroke="#9ca3af" strokeWidth={2} fillOpacity={1} fill="url(#colorGrid)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Status Widgets */}
                <div className="space-y-6">
                    {/* Battery Widget */}
                    <div className={`p-6 rounded-2xl border shadow-sm transition-colors ${batteryLevel < 20 ? 'bg-red-50 border-red-200' : 'bg-white border-gray-100'
                        }`}>
                        <div className="flex justify-between items-start mb-4">
                            <h3 className={`font-bold ${batteryLevel < 20 ? 'text-red-700' : 'text-gray-900'}`}>Battery Status</h3>
                            <Battery className={`w-6 h-6 ${batteryLevel < 20 ? 'text-red-500' : 'text-primary'}`} />
                        </div>
                        <div className="text-3xl font-bold mb-2">{batteryLevel}%</div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className={`h-2.5 rounded-full transition-all duration-500 ${batteryLevel < 20 ? 'bg-red-500' : 'bg-primary'
                                }`} style={{ width: `${batteryLevel}%` }}></div>
                        </div>
                        {batteryLevel < 20 && (
                            <div className="mt-4 flex items-center gap-2 text-red-600 text-sm font-medium animate-pulse">
                                <AlertTriangle className="w-4 h-4" />
                                Low Battery Alert!
                            </div>
                        )}
                    </div>

                    {/* Current Generation */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-4">Live Generation</h3>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-500">Solar Output</span>
                            <span className="font-bold text-lg">{solarGeneration} kW</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-500">Grid Usage</span>
                            <span className="font-bold text-lg">{gridConsumption} kW</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-emerald-100 text-primary rounded-xl flex items-center justify-center">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-gray-500 text-sm">Money Saved</div>
                            <div className="text-2xl font-bold">₹{savings.toLocaleString()}</div>
                        </div>
                    </div>
                    <div className="text-xs text-emerald-600 font-medium">+₹120 this week</div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                            <Leaf className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-gray-500 text-sm">CO2 Offset</div>
                            <div className="text-2xl font-bold">{co2.toFixed(2)} kg</div>
                        </div>
                    </div>
                    <div className="text-xs text-blue-600 font-medium">Eq. to {Math.floor(co2 / 20)} trees planted</div>
                </div>

                <WeatherWidget />
            </div>
        </div>
    )
}
