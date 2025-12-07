'use client'

import { Save, User, Shield, Zap, DollarSign } from 'lucide-react'

export default function SettingsPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">System Settings</h1>
                <p className="text-slate-500 text-sm">Configure global parameters for the SunStream Grid.</p>
            </div>

            {/* Pricing Configuration */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                    <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                        <DollarSign className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900">Dynamic Pricing</h3>
                        <p className="text-xs text-slate-500">Set base rates for energy credits and consumption.</p>
                    </div>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Grid Consumption Rate (₹/kWh)</label>
                        <input type="number" defaultValue="7.50" className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Solar Feed-in Tariff (₹/kWh)</label>
                        <input type="number" defaultValue="4.25" className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Peak Hours Surcharge (%)</label>
                        <input type="number" defaultValue="20" className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Off-Peak Discount (%)</label>
                        <input type="number" defaultValue="15" className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
                    </div>
                </div>
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800">
                        <Save className="w-4 h-4" /> Save Changes
                    </button>
                </div>
            </div>

            {/* VPP Configuration */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                        <Zap className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900">Virtual Power Plant (VPP)</h3>
                        <p className="text-xs text-slate-500">Configure automated demand response thresholds.</p>
                    </div>
                </div>
                <div className="p-6 space-y-6">
                    <div>
                        <label className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-slate-700">Auto-Discharge Threshold</span>
                            <span className="text-sm text-slate-500">Trigger when grid load &gt; 90%</span>
                        </label>
                        <input type="range" className="w-full accent-emerald-500" />
                    </div>
                    <div className="flex items-center gap-4">
                        <input type="checkbox" id="reserve" defaultChecked className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500" />
                        <label htmlFor="reserve" className="text-sm text-slate-700">Always keep 20% battery reserve for users</label>
                    </div>
                    <div className="flex items-center gap-4">
                        <input type="checkbox" id="notify" defaultChecked className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500" />
                        <label htmlFor="notify" className="text-sm text-slate-700">Notify users 15 mins before discharge event</label>
                    </div>
                </div>
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800">
                        <Save className="w-4 h-4" /> Save Configuration
                    </button>
                </div>
            </div>

            {/* Admin Users */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                        <Shield className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900">Admin Access</h3>
                        <p className="text-xs text-slate-500">Manage team members with portal access.</p>
                    </div>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xs">JD</div>
                                <div>
                                    <div className="text-sm font-medium text-slate-900">John Doe (You)</div>
                                    <div className="text-xs text-slate-500">Super Admin</div>
                                </div>
                            </div>
                            <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded">Active</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs">AS</div>
                                <div>
                                    <div className="text-sm font-medium text-slate-900">Alice Smith</div>
                                    <div className="text-xs text-slate-500">Grid Operator</div>
                                </div>
                            </div>
                            <button className="text-xs text-red-600 hover:underline">Revoke</button>
                        </div>
                    </div>
                    <button className="mt-4 flex items-center gap-2 text-sm text-emerald-600 font-medium hover:text-emerald-700">
                        <User className="w-4 h-4" /> Add New User
                    </button>
                </div>
            </div>
        </div>
    )
}
