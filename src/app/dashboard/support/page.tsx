'use client'

import { MessageSquare, Phone, Mail, ChevronRight } from 'lucide-react'

export default function SupportPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Help & Support</h1>
                <p className="text-gray-500 text-sm">Get assistance with your solar system or billing.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Ticket Form */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h2 className="text-lg font-bold mb-6">Create Support Ticket</h2>
                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Ticket Submitted Successfully!'); }}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Issue Type</label>
                                <select className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-gray-50">
                                    <option>Hardware Fault</option>
                                    <option>Billing Issue</option>
                                    <option>Performance Drop</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                                <select className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-gray-50">
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                            <input type="text" placeholder="Brief summary of the issue" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-gray-50" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none h-32 bg-gray-50" placeholder="Describe your issue in detail..."></textarea>
                        </div>

                        <button className="w-full py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition shadow-lg hover:shadow-xl">
                            Submit Ticket
                        </button>
                    </form>
                </div>

                {/* Contact Info & FAQ */}
                <div className="space-y-6">
                    <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                        <h3 className="font-bold text-emerald-900 mb-4">Contact Us Directly</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-emerald-800">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold uppercase opacity-70">Call Us</div>
                                    <div className="font-medium">1800-SUN-HELP</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-emerald-800">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold uppercase opacity-70">Email Us</div>
                                    <div className="font-medium">support@sunstream.com</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-4">Quick FAQs</h3>
                        <div className="space-y-2">
                            {[
                                { q: 'How to read my bill?', a: 'Your bill shows the total energy consumed from the grid minus the solar energy exported. The "Net Payable" amount is calculated based on this difference.' },
                                { q: 'Inverter showing red light?', a: 'A red light usually indicates a fault. Try restarting the inverter. If the issue persists, please create a support ticket with the error code displayed.' },
                                { q: 'Updating payment method', a: 'Go to the "Billing" tab and click on "Manage Payment Methods". You can add a new card or link a bank account there.' }
                            ].map((faq, i) => (
                                <details key={i} className="group bg-gray-50 rounded-lg overflow-hidden">
                                    <summary className="flex items-center justify-between p-3 text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100 transition list-none">
                                        {faq.q}
                                        <ChevronRight className="w-4 h-4 text-gray-400 transition-transform group-open:rotate-90" />
                                    </summary>
                                    <div className="p-3 pt-0 text-xs text-gray-500 leading-relaxed">
                                        {faq.a}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
