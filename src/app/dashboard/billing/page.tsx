'use client'

import { useUserStore } from '@/lib/store'
import { CreditCard, Download, Clock } from 'lucide-react'

export default function BillingPage() {
    const { planTier } = useUserStore()

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Billing & Payments</h1>
                <p className="text-gray-500 text-sm">Manage your subscription and view payment history.</p>
            </div>

            {/* Current Plan Card */}
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white p-8 rounded-3xl shadow-lg">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="text-emerald-100 font-medium mb-1">Current Subscription</div>
                        <h2 className="text-4xl font-bold mb-4">{planTier} Plan</h2>
                        <div className="flex items-center gap-2 text-sm bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur-sm">
                            <Clock className="w-4 h-4" />
                            <span>Next billing date: Jan 07, 2025</span>
                        </div>
                    </div>
                    <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                        <CreditCard className="w-8 h-8" />
                    </div>
                </div>
            </div>

            {/* Invoices Table */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h2 className="text-lg font-bold mb-6">Recent Invoices</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-gray-500 border-b border-gray-100">
                            <tr>
                                <th className="pb-3 font-medium">Month</th>
                                <th className="pb-3 font-medium">Amount</th>
                                <th className="pb-3 font-medium">Status</th>
                                <th className="pb-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            <tr>
                                <td className="py-4">November 2024</td>
                                <td className="py-4 font-bold">₹{planTier === 'Pro' ? '2999' : planTier === 'Advanced' ? '1999' : '999'}</td>
                                <td className="py-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Paid</span></td>
                                <td className="py-4 text-right">
                                    <button className="text-gray-400 hover:text-primary flex items-center gap-1 ml-auto">
                                        <Download className="w-4 h-4" /> PDF
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td className="py-4">December 2024</td>
                                <td className="py-4 font-bold">₹{planTier === 'Pro' ? '2999' : planTier === 'Advanced' ? '1999' : '999'}</td>
                                <td className="py-4"><span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">Due</span></td>
                                <td className="py-4 text-right">
                                    <button onClick={() => alert('Payment Successful!')} className="text-primary font-bold hover:underline">
                                        Pay Now
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
