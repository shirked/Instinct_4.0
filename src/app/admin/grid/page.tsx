'use client'

import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Activity, Zap, AlertTriangle, Thermometer } from 'lucide-react'

export default function GridHealthPage() {
    // Mock Data
    const voltageData = Array.from({ length: 24 }, (_, i) => ({
        time: `${i}:00`,
        voltage: 230 + Math.random() * 10 - 5, // Fluctuate around 230V
        frequency: 50 + Math.random() * 0.2 - 0.1 // Fluctuate around 50Hz
    }))

    const transformerLoad = [
        { name: 'TR-01 (Sector 45)', load: 85, status: 'Critical' },
        { name: 'TR-02 (DLF Ph3)', load: 45, status: 'Normal' },
        { name: 'TR-03 (Cyber City)', load: 92, status: 'Overload' },
        { name: 'TR-04 (Sohna Rd)', load: 60, status: 'Normal' },
        { name: 'TR-05 (Golf Course)', load: 78, status: 'Warning' },
    ]

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Grid Health Monitor</h1>
                <p className="text-slate-500 text-sm">Real-time technical metrics and infrastructure status.</p>
            </div>

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="text-slate-500 text-xs font-bold uppercase mb-1">Avg Voltage</div>
                    <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-slate-900">231.4 V</span>
                        <span className="text-emerald-500 text-xs font-medium mb-1">Stable</span>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="text-slate-500 text-xs font-bold uppercase mb-1">Grid Frequency</div>
                    <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-slate-900">50.02 Hz</span>
                        <span className="text-emerald-500 text-xs font-medium mb-1">Perfect</span>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="text-slate-500 text-xs font-bold uppercase mb-1">Power Factor</div>
                    <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-slate-900">0.98</span>
                        <span className="text-emerald-500 text-xs font-medium mb-1">Efficient</span>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="text-slate-500 text-xs font-bold uppercase mb-1">Active Alerts</div>
                    <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-red-600">3</span>
                        <span className="text-red-500 text-xs font-medium mb-1">Critical</span>
                    </div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Voltage Stability */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-900 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-blue-500" /> Voltage Stability (24h)
                        </h3>
                        <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">Target: 230V ± 6%</span>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={voltageData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <YAxis domain={[220, 240]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <Tooltip />
                                <Line type="monotone" dataKey="voltage" stroke="#3b82f6" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Transformer Load */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-900 flex items-center gap-2">
                            <Zap className="w-5 h-5 text-orange-500" /> Transformer Load
                        </h3>
                    </div>
                    <div className="space-y-4">
                        {transformerLoad.map((tr) => (
                            <div key={tr.name} className="space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-slate-700">{tr.name}</span>
                                    <span className={`font-bold ${tr.status === 'Critical' || tr.status === 'Overload' ? 'text-red-600' :
                                        tr.status === 'Warning' ? 'text-orange-500' : 'text-emerald-600'
                                        }`}>{tr.load}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-2">
                                    <div
                                        className={`h-2 rounded-full transition-all ${tr.load > 90 ? 'bg-red-500' :
                                            tr.load > 75 ? 'bg-orange-500' : 'bg-emerald-500'
                                            }`}
                                        style={{ width: `${tr.load}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Heatmap / Alerts Section */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-500" /> Infrastructure Alerts
                </h3>
                <div className="grid gap-4">
                    <div className="flex items-start gap-4 p-4 bg-red-50 border border-red-100 rounded-lg">
                        <Thermometer className="w-5 h-5 text-red-600 mt-1" />
                        <div>
                            <h4 className="font-bold text-red-900">Transformer Overheating (TR-03)</h4>
                            <p className="text-sm text-red-700 mt-1">Core temperature exceeded 85°C. Auto-shutdown sequence initiated.</p>
                            <div className="mt-2 text-xs text-red-600 font-mono">Time: 14:32:05 | Location: Cyber City</div>
                        </div>
                        <button className="ml-auto px-3 py-1 bg-white border border-red-200 text-red-700 text-xs font-bold rounded hover:bg-red-50">
                            Dispatch Crew
                        </button>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-orange-50 border border-orange-100 rounded-lg">
                        <Activity className="w-5 h-5 text-orange-600 mt-1" />
                        <div>
                            <h4 className="font-bold text-orange-900">Voltage Sag Detected</h4>
                            <p className="text-sm text-orange-700 mt-1">Sector 45 feeder reported momentary drop to 210V.</p>
                            <div className="mt-2 text-xs text-orange-600 font-mono">Time: 12:15:00 | Location: Sector 45</div>
                        </div>
                        <button className="ml-auto px-3 py-1 bg-white border border-orange-200 text-orange-700 text-xs font-bold rounded hover:bg-orange-50">
                            Acknowledge
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
