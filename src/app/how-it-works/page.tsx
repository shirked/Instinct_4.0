'use client'

import { Sun, Battery, Zap, ArrowRight, TrendingDown, Coins, ShieldCheck } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function HowItWorks() {
    const router = useRouter()

    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 flex justify-between items-center p-4 md:p-6">
                <div className="flex items-center gap-2 text-primary font-bold text-2xl cursor-pointer" onClick={() => router.push('/')}>
                    <Sun className="w-8 h-8" />
                    <span>SunStream</span>
                </div>
                <button onClick={() => router.push('/')} className="text-sm font-medium text-gray-600 hover:text-primary">
                    Back to Home
                </button>
            </nav>

            {/* Hero */}
            <section className="py-20 px-4 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">The Science of <span className="text-primary">Saving</span></h1>
                <p className="text-xl text-gray-600 mb-12">
                    Most people think solar is expensive. It is—if you buy it. <br />
                    SunStream flips the script. We own the hardware; you just pay for the service.
                </p>
            </section>

            {/* The 3-Step Logic */}
            <section className="py-16 px-4 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-16">Our 3-Step Savings Engine</h2>

                    <div className="grid md:grid-cols-3 gap-12">
                        {/* Step 1 */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-emerald-100 text-primary font-bold px-4 py-2 rounded-bl-2xl">01</div>
                            <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mb-6">
                                <Sun className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Solar Direct</h3>
                            <p className="text-gray-600 mb-4">
                                During the day, your home runs directly on sunshine. This is "free" energy that bypasses the grid entirely.
                            </p>
                            <div className="text-sm font-semibold text-emerald-600 flex items-center gap-2">
                                <TrendingDown className="w-4 h-4" /> Reduces Grid Bill by ~40%
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-emerald-100 text-primary font-bold px-4 py-2 rounded-bl-2xl">02</div>
                            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                                <Battery className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Battery Arbitrage</h3>
                            <p className="text-gray-600 mb-4">
                                We store excess energy when it's cheap (daytime) and use it when it's expensive (evening peak hours).
                            </p>
                            <div className="text-sm font-semibold text-emerald-600 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4" /> Avoids Peak Tariffs
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-emerald-100 text-primary font-bold px-4 py-2 rounded-bl-2xl">03</div>
                            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                                <Zap className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Net Metering</h3>
                            <p className="text-gray-600 mb-4">
                                Any energy you don't use is sent back to the grid. The utility company pays YOU for this power via bill credits.
                            </p>
                            <div className="text-sm font-semibold text-emerald-600 flex items-center gap-2">
                                <Coins className="w-4 h-4" /> Earns Bill Credits
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison */}
            <section className="py-20 px-4 max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Why Subscription Wins</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="p-8 rounded-3xl border-2 border-gray-100 opacity-70 grayscale hover:grayscale-0 transition duration-500">
                        <h3 className="text-2xl font-bold mb-6 text-gray-500">Buying Solar</h3>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-600"><span className="text-red-500 font-bold">✕</span> High Upfront Cost (₹3L+)</li>
                            <li className="flex items-center gap-3 text-gray-600"><span className="text-red-500 font-bold">✕</span> You pay for maintenance</li>
                            <li className="flex items-center gap-3 text-gray-600"><span className="text-red-500 font-bold">✕</span> Battery replacement is expensive</li>
                            <li className="flex items-center gap-3 text-gray-600"><span className="text-red-500 font-bold">✕</span> Technology gets outdated</li>
                        </ul>
                    </div>
                    <div className="p-8 rounded-3xl border-2 border-primary bg-emerald-50 shadow-xl transform md:scale-105">
                        <h3 className="text-2xl font-bold mb-6 text-primary">SunStream Subscription</h3>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 font-medium"><CheckCircle className="w-5 h-5 text-primary" /> ₹0 Upfront Cost</li>
                            <li className="flex items-center gap-3 font-medium"><CheckCircle className="w-5 h-5 text-primary" /> Free Maintenance & Repairs</li>
                            <li className="flex items-center gap-3 font-medium"><CheckCircle className="w-5 h-5 text-primary" /> Free Battery Upgrades</li>
                            <li className="flex items-center gap-3 font-medium"><CheckCircle className="w-5 h-5 text-primary" /> Latest Tech Always</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-4 bg-gray-900 text-white text-center">
                <h2 className="text-4xl font-bold mb-6">Ready to start saving?</h2>
                <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Join the energy revolution today. No loans, no stress, just savings.</p>
                <button onClick={() => router.push('/')} className="bg-primary text-white px-10 py-4 rounded-full text-xl font-bold hover:bg-emerald-700 transition shadow-lg hover:shadow-emerald-900/50">
                    View Plans & Subscribe
                </button>
            </section>
        </div>
    )
}

function CheckCircle({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
        </svg>
    )
}
