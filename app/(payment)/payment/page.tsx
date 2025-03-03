'use client'

import React, {useState} from 'react'
import BackButton from "@/app/components/BackButton";

export default function PaymentPage() {
    const [paymentMethod, setPaymentMethod] = useState('credit-card')

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-bg rounded-3xl p-8 shadow-neumorph">
                <h1 className="text-3xl text-text mb-8 text-center">送料と手数料のお支払い</h1>

                <div className="bg-bg
                 rounded-3xl p-5 mb-8 shadow-neumorph">
                    <h2 className="text-2xl text-text mb-4">お支払い内容</h2>
                    <div className="flex justify-between mb-2 text-text">
                        <span>送料：</span>
                        <span>¥800</span>
                    </div>
                    <div className="flex justify-between mb-2 text-text">
                        <span>手数料：</span>
                        <span>¥500</span>
                    </div>
                    <div
                        className="flex justify-between mt-4 pt-4 border-t border-gray-300 font-bold text-lg text-text">
                        <span>合計：</span>
                        <span>¥1,300</span>
                    </div>
                </div>

                <form className="bg-bg
                 rounded-3xl p-5">
                    <h2 className="text-2xl text-text mb-4">お支払い方法</h2>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        {['credit-card', 'konbini', 'bank-transfer', 'paypay'].map((method) => (
                            <label key={method}
                                   className="flex items-center p-3 bg-bg rounded-full shadow-neumorph cursor-pointer">
                                <input
                                    type="radio"
                                    name="payment"
                                    value={method}
                                    checked={paymentMethod === method}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="mr-2 accent-text"
                                />
                                <span className="text-text">{getPaymentMethodLabel(method)}</span>
                            </label>
                        ))}
                    </div>

                    {paymentMethod === 'credit-card' && (
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="card-number" className="block mb-1 text-text">カード番号</label>
                                <input type="text" id="card-number" name="card-number" placeholder="1234 5678 9012 3456"
                                       required className="w-full p-3 rounded-full bg-bg shadow-inner"/>
                            </div>
                            <div>
                                <label htmlFor="card-name" className="block mb-1 text-text">カード名義人</label>
                                <input type="text" id="card-name" name="card-name" placeholder="TARO YAMADA" required
                                       className="w-full p-3 rounded-full bg-bg shadow-inner"/>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label htmlFor="expiry-date" className="block mb-1 text-text">有効期限</label>
                                    <input type="text" id="expiry-date" name="expiry-date" placeholder="MM/YY" required
                                           className="w-full p-3 rounded-full bg-bg shadow-inner"/>
                                </div>
                                <div className="flex-1">
                                    <label htmlFor="cvv" className="block mb-1 text-text">セキュリティコード</label>
                                    <input type="text" id="cvv" name="cvv" placeholder="123" required
                                           className="w-full p-3 rounded-full bg-bg shadow-inner"/>
                                </div>
                            </div>
                        </div>
                    )}

                    <button type="submit" className="w-full mt-6 p-4 bg-text text-bg
                     rounded-full text-lg shadow-neumorph hover:bg-gray-600 transition-colors">
                        支払いを確定する
                    </button>
                </form>
            </div>
            <BackButton/>
        </div>
    )
}

function getPaymentMethodLabel(method: string) {
    switch (method) {
        case 'credit-card':
            return 'クレジットカード'
        case 'konbini':
            return 'コンビニ決済'
        case 'bank-transfer':
            return '銀行振込'
        case 'paypay':
            return 'PayPay'
        default:
            return ''
    }
}

