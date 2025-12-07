'use client'

import { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ArrowUpRight, CheckCircle, XCircle, AlertCircle, Zap, Activity, Users } from 'lucide-react'

export default function AdminDashboard() {
    // Mock Data for Graph
    const data = [
        { time: '00:00', generation: 10, consumption: 20 },
        { time: '04:00', generation: 5, consumption: 18 },
        { time: '08:00', generation: 35, consumption: 45 },
        { time: '12:00', generation: 85, consumption: 60 },
        { time: '16:00', generation: 65, consumption: 55 },
        { time: '20:00', generation: 15, consumption: 70 },
        { time: '23:59', generation: 8, consumption: 30 },
    ]

    // Mock Data for Approvals
    const [approvals, setApprovals] = useState([
        { id: 'USR-1024', location: 'Sector 45, Gurgaon', size: '5.2 kW', date: '2024-12-06', status: 'Pending' },
        { id: 'USR-1025', location: 'DLF Phase 3', size: '8.0 kW', date: '2024-12-07', status: 'Pending' },
        { id: 'USR-1026', location: 'Sohna Road', size: '3.5 kW', date: '2024-12-07', status: 'Pending' },
        { id: 'USR-1027', location: 'Cyber City', size: '12.0 kW', date: '2024-12-05', status: 'Rejected' },
        { id: 'USR-1028', location: 'Golf Course Rd', size: '6.5 kW', date: '2024-12-04', status: 'Approved' },
    ])

    const [vppEnabled, setVppEnabled] = useState(false)
    const [notification, setNotification] = useState<string | null>(null)

    const handleApprove = (id: string) => {
        setApprovals(prev => prev.map(app => app.id === id ? { ...app, status: 'Approved' } : app))
        showNotification(`Net-Metering Synchronized for ${id}`)
    }

    const handleReject = (id: string) => {
        setApprovals(prev => prev.map(app => app.id === id ? { ...app, status: 'Rejected' } : app))
        showNotification(`Application Rejected for ${id}`)
    }

    const toggleVPP = () => {
        const newState = !vppEnabled
        setVppEnabled(newState)
        if (newState) {
            showNotification('Command sent to 5,000 batteries to discharge to Grid.')
        } else {
            showNotification('VPP Mode Disabled. Returning to standard operation.')
        }
    }

    const showNotification = (msg: string) => {
        setNotification(msg)
        setTimeout(() => setNotification(null), 3000)
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Grid Overview</h1>
                    <p className="text-slate-500 text-sm">Real-time monitoring and management</p>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
                    <div className={`w-3 h-3 rounded-full ${vppEnabled ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
                    <span className="text-sm font-medium text-slate-700">VPP Status: {vppEnabled ? 'Active' : 'Standby'}</span>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Solar Export</p>
                            <h3 className="text-3xl font-bold text-slate-900 mt-1">45.2 MW</h3>
                        </div>
                        <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                            <Zap className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-emerald-600 font-medium">
                        <ArrowUpRight className="w-4 h-4" />
                        <span>+12.5% from yesterday</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Grid Load Stability</p>
                            <h3 className="text-3xl font-bold text-slate-900 mt-1">98.4%</h3>
                        </div>
                        <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                            <Activity className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-slate-500 font-medium">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span>Optimal Range</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Approvals</p>
                            <h3 className="text-3xl font-bold text-slate-900 mt-1">
                                {approvals.filter(a => a.status === 'Pending').length}
                            </h3>
                        </div>
                        <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                            <Users className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-orange-600 font-medium">
                        <AlertCircle className="w-4 h-4" />
                        <span>Action Required</span>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chart Section */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-6">Grid Load vs. Generation</h3>
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorGen" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorCons" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#64748b" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="generation" name="Solar Generation" stroke="#10b981" strokeWidth={2} fill="url(#colorGen)" />
                                <Area type="monotone" dataKey="consumption" name="City Consumption" stroke="#64748b" strokeWidth={2} fill="url(#colorCons)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Load Management Widget */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
                    <h3 className="font-bold text-slate-900 mb-2">Load Management Simulator</h3>
                    <p className="text-sm text-slate-500 mb-8">Control distributed energy resources (DERs) to stabilize the grid.</p>

                    <div className="mt-auto bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-bold text-slate-700">Virtual Power Plant (VPP)</span>
                            <button
                                onClick={toggleVPP}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${vppEnabled ? 'bg-emerald-500' : 'bg-slate-300'}`}
                            >
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${vppEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                            </button>
                        </div>
                        <p className="text-xs text-slate-500">
                            {vppEnabled
                                ? "Active: Discharging 5,000 connected batteries to support peak load."
                                : "Inactive: Batteries are in standard self-consumption mode."}
                        </p>
                    </div>
                </div>
            </div>

            {/* Approvals Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="font-bold text-slate-900">Net-Metering Approvals</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">User ID</th>
                                <th className="px-6 py-4">Location</th>
                                <th className="px-6 py-4">System Size</th>
                                <th className="px-6 py-4">Date Requested</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {approvals.map((app) => (
                                <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">{app.id}</td>
                                    <td className="px-6 py-4 text-slate-600">{app.location}</td>
                                    <td className="px-6 py-4 text-slate-600">{app.size}</td>
                                    <td className="px-6 py-4 text-slate-600">{app.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${app.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                                                app.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                                    'bg-orange-100 text-orange-700'
                                            }`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        {app.status === 'Pending' && (
                                            <>
                                                <button
                                                    onClick={() => handleApprove(app.id)}
                                                    className="text-emerald-600 hover:text-emerald-800 font-medium text-xs uppercase tracking-wide"
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReject(app.id)}
                                                    className="text-red-600 hover:text-red-800 font-medium text-xs uppercase tracking-wide"
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Toast Notification */}
            {notification && (
                <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-3 rounded-lg shadow-xl flex items-center gap-3 animate-in slide-in-from-bottom-5 fade-in duration-300">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    <span className="font-medium">{notification}</span>
                </div>
            )}
        </div>
    )
}
