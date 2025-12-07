'use client'

import { useUserStore } from '@/lib/store'
import { useRouter } from 'next/navigation'
import { Check, Sun, Zap, Battery, Calculator } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'
import PaymentModal from '@/components/PaymentModal'
import LoginModal from '@/components/LoginModal'

export default function Home() {
  const router = useRouter()
  const subscribe = useUserStore((state) => state.subscribe)
  const [bill, setBill] = useState(5000)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; amount: string; tier: 'Essential' | 'Advanced' | 'Pro' } | null>(null)

  const handleSubscribeClick = (tier: 'Essential' | 'Advanced' | 'Pro', amount: string) => {
    setSelectedPlan({ name: tier, amount, tier })
    setIsModalOpen(true)
  }

  const onPaymentSuccess = () => {
    if (selectedPlan) {
      subscribe(selectedPlan.tier)
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 flex justify-between items-center p-4 md:p-6">
        <div className="flex items-center gap-2 text-primary font-bold text-2xl">
          <Sun className="w-8 h-8" />
          <span>SunStream</span>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
          <button onClick={() => router.push('/how-it-works')} className="hover:text-primary">How it Works</button>
          <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary">Pricing</button>
          <button onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary">Calculator</button>
          <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary">About</button>
        </div>
        <div className="flex gap-3">
          <button onClick={() => router.push('/admin')} className="bg-slate-900 text-white px-4 py-2 rounded-full font-medium hover:bg-slate-800 transition">
            Admin
          </button>
          <button onClick={() => setIsLoginModalOpen(true)} className="bg-gray-100 text-gray-900 px-4 py-2 rounded-full font-medium hover:bg-gray-200 transition">
            User
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="text-left">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Zero Upfront Cost.<br />
            <span className="text-primary">Clean Energy on Subscription.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            Stop buying solar panels. Subscribe to SunStream and get clean energy delivered to your home instantly. Monitor usage, save money, and save the planet.
          </p>
          <div className="flex gap-4">
            <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="bg-primary text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-emerald-700 transition shadow-lg hover:shadow-xl">
              View Plans
            </button>
            <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white text-gray-900 border border-gray-200 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-50 transition">
              Learn More
            </button>
          </div>
        </div>
        <div className="relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl">
          <Image src="/hero.png" alt="Smart Solar Home" fill className="object-cover" />
        </div>
      </section>

      {/* Savings Calculator */}
      <section id="calculator" className="py-20 px-4 bg-emerald-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-800 px-4 py-2 rounded-full mb-6 text-emerald-100 font-medium">
            <Calculator className="w-5 h-5" /> Savings Calculator
          </div>
          <h2 className="text-4xl font-bold mb-12">Calculate Your Savings</h2>

          <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl max-w-2xl mx-auto">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <label className="text-lg font-semibold">Your Monthly Electricity Bill (₹)</label>
                <input
                  type="number"
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="border border-gray-300 rounded-lg px-3 py-2 w-32 text-right font-bold text-xl text-primary focus:ring-2 focus:ring-primary outline-none"
                />
              </div>
              <input
                type="range"
                min="1000"
                max="20000"
                step="100"
                value={bill}
                onChange={(e) => setBill(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>₹1,000</span>
                <span>₹20,000+</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
              <div>
                <div className="text-gray-600 text-sm mb-1">Estimated Monthly Savings</div>
                <div className="text-3xl font-bold text-primary">₹{Math.round(bill * 0.4).toLocaleString()}</div>
              </div>
              <div>
                <div className="text-gray-600 text-sm mb-1">Yearly Savings</div>
                <div className="text-3xl font-bold text-emerald-700">₹{Math.round(bill * 0.4 * 12).toLocaleString()}</div>
              </div>
            </div>
            <p className="text-gray-500 text-sm mt-6">Based on average solar production and grid rates. Actual savings may vary.</p>
          </div>
        </div>
      </section>

      {/* Features Teaser */}
      <section id="features" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-emerald-100 text-primary rounded-xl flex items-center justify-center mb-6">
              <Sun className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Solar Generation</h3>
            <p className="text-gray-600">Real-time tracking of your energy production. See exactly how much power your roof is generating.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-emerald-100 text-primary rounded-xl flex items-center justify-center mb-6">
              <Battery className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Battery Storage</h3>
            <p className="text-gray-600">Smart battery management ensures you have power even when the sun goes down or the grid fails.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-emerald-100 text-primary rounded-xl flex items-center justify-center mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Grid Sync</h3>
            <p className="text-gray-600">Seamless integration with the grid. Sell excess power back or draw from it when needed.</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Simple, Transparent Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Essential Tier */}
          <div className="bg-white p-8 rounded-3xl border border-gray-200 hover:border-primary hover:shadow-xl transition relative flex flex-col">
            <h3 className="text-2xl font-bold mb-2">Essential</h3>
            <div className="text-4xl font-bold mb-6">₹999<span className="text-lg text-gray-500 font-normal">/mo</span></div>
            <p className="text-gray-600 mb-8">Perfect for small households starting their green journey.</p>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-primary" /> 3kW Solar System</li>
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-primary" /> Basic Monitoring</li>
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-primary" /> Grid Tie-in</li>
            </ul>
            <button onClick={() => handleSubscribeClick('Essential', '999')} className="w-full py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition">
              Subscribe Now
            </button>
          </div>

          {/* Advanced Tier */}
          <div className="bg-primary p-8 rounded-3xl text-white shadow-2xl transform md:-translate-y-4 flex flex-col">
            <div className="absolute top-0 right-0 bg-emerald-400 text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl text-emerald-900">MOST POPULAR</div>
            <h3 className="text-2xl font-bold mb-2">Advanced</h3>
            <div className="text-4xl font-bold mb-6">₹1999<span className="text-lg text-emerald-100 font-normal">/mo</span></div>
            <p className="text-emerald-100 mb-8">Ideal for medium-sized homes with higher energy needs.</p>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-white" /> 5kW Solar System</li>
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-white" /> 5kWh Battery Backup</li>
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-white" /> Advanced Analytics</li>
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-white" /> Priority Support</li>
            </ul>
            <button onClick={() => handleSubscribeClick('Advanced', '1999')} className="w-full py-3 rounded-xl bg-white text-primary font-bold hover:bg-gray-100 transition">
              Subscribe Now
            </button>
          </div>

          {/* Pro Tier */}
          <div className="bg-white p-8 rounded-3xl border border-gray-200 hover:border-primary hover:shadow-xl transition flex flex-col">
            <h3 className="text-2xl font-bold mb-2">Pro</h3>
            <div className="text-4xl font-bold mb-6">₹2999<span className="text-lg text-gray-500 font-normal">/mo</span></div>
            <p className="text-gray-600 mb-8">Complete energy independence for large homes.</p>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-primary" /> 10kW Solar System</li>
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-primary" /> 10kWh Battery Backup</li>
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-primary" /> Real-time Grid Trading</li>
              <li className="flex items-center gap-3"><Check className="w-5 h-5 text-primary" /> 24/7 Dedicated Support</li>
            </ul>
            <button onClick={() => handleSubscribeClick('Pro', '2999')} className="w-full py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition">
              Subscribe Now
            </button>
          </div>
        </div>
      </section>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        planName={selectedPlan?.name || ''}
        amount={selectedPlan?.amount || ''}
        onPaymentSuccess={onPaymentSuccess}
      />

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-emerald-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">About SunStream</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            We are on a mission to democratize clean energy. By removing the high upfront costs of solar hardware, we make sustainable living accessible to everyone.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
              <h3 className="text-xl font-bold mb-2 text-primary">Our Vision</h3>
              <p className="text-gray-600">A world where every home is a power plant, contributing to a greener, more resilient energy grid.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-primary">The Technology</h3>
              <p className="text-gray-600">Powered by advanced IoT sensors and AI-driven grid management to optimize your energy usage.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-primary">The Impact</h3>
              <p className="text-gray-600">Join thousands of households reducing their carbon footprint and saving on electricity bills.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sun className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">SunStream</span>
          </div>
          <p className="text-gray-400">© 2025 SunStream Energy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
