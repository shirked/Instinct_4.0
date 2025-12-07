'use client'

import { useState } from 'react'
import { Search, Filter, CheckCircle, XCircle, MoreHorizontal, Download } from 'lucide-react'

export default function ApprovalsPage() {
    const [filter, setFilter] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All')
    const [search, setSearch] = useState('')

    // Mock Data
    const [requests, setRequests] = useState([
        { id: 'REQ-2024-001', user: 'Amit Sharma', location: 'Sector 45, Gurgaon', size: '5.2 kW', date: '2024-12-06', status: 'Pending' },
        { id: 'REQ-2024-002', user: 'Priya Verma', location: 'DLF Phase 3', size: '8.0 kW', date: '2024-12-07', status: 'Pending' },
        { id: 'REQ-2024-003', user: 'Rahul Singh', location: 'Sohna Road', size: '3.5 kW', date: '2024-12-07', status: 'Approved' },
        { id: 'REQ-2024-004', user: 'Tech Park Ltd', location: 'Cyber City', size: '120.0 kW', date: '2024-12-05', status: 'Rejected' },
        { id: 'REQ-2024-005', user: 'Green Heights', location: 'Golf Course Rd', size: '45.0 kW', date: '2024-12-04', status: 'Approved' },
        { id: 'REQ-2024-006', user: 'Vikram Malhotra', location: 'Sector 56', size: '6.0 kW', date: '2024-12-08', status: 'Pending' },
        { id: 'REQ-2024-007', user: 'Neha Gupta', location: 'Nirvana Country', size: '10.5 kW', date: '2024-12-08', status: 'Pending' },
    ])

    const filteredRequests = requests.filter(req => {
        const matchesFilter = filter === 'All' || req.status === filter
        const matchesSearch = req.user.toLowerCase().includes(search.toLowerCase()) ||
            req.id.toLowerCase().includes(search.toLowerCase()) ||
            req.location.toLowerCase().includes(search.toLowerCase())
        return matchesFilter && matchesSearch
    })

    const handleStatusChange = (id: string, newStatus: string) => {
        setRequests(prev => prev.map(req => req.id === id ? { ...req, status: newStatus } : req))
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Net-Metering Approvals</h1>
                    <p className="text-slate-500 text-sm">Manage interconnection requests from new solar subscribers.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition">
                    <Download className="w-4 h-4" />
                    Export CSV
                </button>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="flex gap-2">
                    {['All', 'Pending', 'Approved', 'Rejected'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f as 'All' | 'Pending' | 'Approved' | 'Rejected')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search requests..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4">Request ID</th>
                            <th className="px-6 py-4">Subscriber</th>
                            <th className="px-6 py-4">Location</th>
                            <th className="px-6 py-4">System Size</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filteredRequests.map((req) => (
                            <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-slate-900">{req.id}</td>
                                <td className="px-6 py-4 text-slate-700">{req.user}</td>
                                <td className="px-6 py-4 text-slate-500">{req.location}</td>
                                <td className="px-6 py-4 text-slate-700 font-medium">{req.size}</td>
                                <td className="px-6 py-4 text-slate-500">{req.date}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${req.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                                        req.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                            'bg-orange-100 text-orange-700'
                                        }`}>
                                        {req.status === 'Approved' && <CheckCircle className="w-3 h-3" />}
                                        {req.status === 'Rejected' && <XCircle className="w-3 h-3" />}
                                        {req.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        {req.status === 'Pending' ? (
                                            <>
                                                <button
                                                    onClick={() => handleStatusChange(req.id, 'Approved')}
                                                    className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                                                    title="Approve"
                                                >
                                                    <CheckCircle className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(req.id, 'Rejected')}
                                                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                                                    title="Reject"
                                                >
                                                    <XCircle className="w-5 h-5" />
                                                </button>
                                            </>
                                        ) : (
                                            <button className="p-1 text-slate-400 hover:text-slate-600">
                                                <MoreHorizontal className="w-5 h-5" />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredRequests.length === 0 && (
                    <div className="p-8 text-center text-slate-500">
                        No requests found matching your filters.
                    </div>
                )}
            </div>
        </div>
    )
}
