'use client'

import { useState } from 'react'
import { X, CheckCircle, Loader2, CreditCard, Smartphone, Building } from 'lucide-react'

interface PaymentModalProps {
    isOpen: boolean
    onClose: () => void
    planName: string
    amount: string
    onPaymentSuccess: () => void
}

export default function PaymentModal({ isOpen, onClose, planName, amount, onPaymentSuccess }: PaymentModalProps) {
    const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle')
    const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'NetBanking'>('UPI')

    if (!isOpen) return null

    const handlePayment = () => {
        setStatus('processing')
        setTimeout(() => {
            setStatus('success')
            setTimeout(() => {
                onPaymentSuccess()
            }, 1000)
        }, 2000)
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative animate-in fade-in zoom-in duration-200">

                {/* Close Button */}
                {status !== 'processing' && (
                    <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                        <X className="w-6 h-6" />
                    </button>
                )}

                {/* Header */}
                <div className="bg-gray-50 p-6 border-b border-gray-100 text-center">
                    <h2 className="text-xl font-bold text-gray-900">Subscribe to {planName}</h2>
                    <p className="text-gray-500 text-sm mt-1">Complete your payment to activate</p>
                </div>

                {/* Body */}
                <div className="p-6">
                    {status === 'success' ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center animate-in fade-in zoom-in">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-green-700 mb-2">Payment Successful!</h3>
                            <p className="text-gray-500">Redirecting to dashboard...</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-between items-center mb-6 bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                                <span className="text-gray-700 font-medium">Total Due</span>
                                <span className="text-2xl font-bold text-primary">₹{amount}</span>
                            </div>

                            <div className="space-y-4 mb-8">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Select Payment Method</label>

                                <div className="grid grid-cols-3 gap-3">
                                    <button
                                        onClick={() => setPaymentMethod('UPI')}
                                        className={`flex flex-col items-center justify-center p-3 rounded-xl border transition ${paymentMethod === 'UPI' ? 'border-primary bg-emerald-50 text-primary' : 'border-gray-200 hover:border-gray-300'}`}
                                    >
                                        <Smartphone className="w-6 h-6 mb-2" />
                                        <span className="text-xs font-bold">UPI</span>
                                    </button>
                                    <button
                                        onClick={() => setPaymentMethod('Card')}
                                        className={`flex flex-col items-center justify-center p-3 rounded-xl border transition ${paymentMethod === 'Card' ? 'border-primary bg-emerald-50 text-primary' : 'border-gray-200 hover:border-gray-300'}`}
                                    >
                                        <CreditCard className="w-6 h-6 mb-2" />
                                        <span className="text-xs font-bold">Card</span>
                                    </button>
                                    <button
                                        onClick={() => setPaymentMethod('NetBanking')}
                                        className={`flex flex-col items-center justify-center p-3 rounded-xl border transition ${paymentMethod === 'NetBanking' ? 'border-primary bg-emerald-50 text-primary' : 'border-gray-200 hover:border-gray-300'}`}
                                    >
                                        <Building className="w-6 h-6 mb-2" />
                                        <span className="text-xs font-bold">NetBanking</span>
                                    </button>
                                </div>

                                {/* Dynamic Inputs */}
                                <div className="mt-4 animate-in fade-in slide-in-from-top-2">
                                    {paymentMethod === 'UPI' && (
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1">UPI ID</label>
                                            <input type="text" placeholder="username@upi" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
                                        </div>
                                    )}
                                    {paymentMethod === 'Card' && (
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1">Card Number</label>
                                            <input type="text" placeholder="0000 0000 0000 0000" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
                                            <div className="grid grid-cols-2 gap-4 mt-3">
                                                <input type="text" placeholder="MM/YY" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
                                                <input type="text" placeholder="CVV" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
                                            </div>
                                        </div>
                                    )}
                                    {paymentMethod === 'NetBanking' && (
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1">Select Bank</label>
                                            <select className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary outline-none bg-white">
                                                <option>HDFC Bank</option>
                                                <option>SBI</option>
                                                <option>ICICI Bank</option>
                                                <option>Axis Bank</option>
                                            </select>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button
                                onClick={handlePayment}
                                disabled={status === 'processing'}
                                className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-emerald-700 transition shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {status === 'processing' ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                                    </>
                                ) : (
                                    'Pay Now'
                                )}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
