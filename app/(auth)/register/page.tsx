'use client'

import {useState} from 'react'
import Link from 'next/link'

export default function Register() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        phone: '',
        postalCode: '',
        prefecture: '',
        city: '',
        address: '',
        building: '',
        roomNumber: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({...formData, [e.target.name]: e.target.value})
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Handle form submission here
        console.log(formData)
    }

    return (
        <div className="max-w-2xl mx-auto">

            <form onSubmit={handleSubmit} className="bg-background rounded-3xl shadow-neumorph p-8 space-y-6">
                <p className="mb-5 text-[2.4rem] leading-[2.4rem] text-center">会員登録</p>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text mb-1">メールアドレス</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="メールアドレスを入力してください。"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-text mb-1">パスワード</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="パスワードを入力してください。"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text mb-1">氏名</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="氏名を入力してください。"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-text mb-1">電話番号</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="電話番号を入力してください。(ハイフンなし)"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="postalCode"
                           className="block text-sm font-medium text-text mb-1">郵便番号(半角数字)</label>
                    <input
                        type="text"
                        id="postalCode"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        placeholder="郵便番号を入力してください。(ハイフンなし)"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="prefecture" className="block text-sm font-medium text-text mb-1">都道府県</label>
                    <input
                        type="text"
                        id="prefecture"
                        name="prefecture"
                        value={formData.prefecture}
                        onChange={handleChange}
                        placeholder="例：〇〇県"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="city" className="block text-sm font-medium text-text mb-1">市区町村</label>
                    <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="例：〇〇市 〇〇町"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="address" className="block text-sm font-medium text-text mb-1">丁目・番地・号</label>
                    <input
                        type="text"
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="例：1-2-3　(数字は半角数字のみ)"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="building" className="block text-sm font-medium text-text mb-1">建物名</label>
                    <input
                        type="text"
                        id="building"
                        name="building"
                        value={formData.building}
                        onChange={handleChange}
                        placeholder="例：〇〇マンション"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                    />
                </div>

                <div>
                    <label htmlFor="roomNumber" className="block text-sm font-medium text-text mb-1">部屋番号</label>
                    <input
                        type="text"
                        id="roomNumber"
                        name="roomNumber"
                        value={formData.roomNumber}
                        onChange={handleChange}
                        placeholder="例：123　(数字は半角数字のみ)"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                    />
                </div>

                <div className="text-center">
                    <Link href="#" className="text-text hover:underline">
                        <p className="text-lg mb-4">規約および個人情報保護方針への同意が必要です。</p>
                    </Link>
                    <button
                        type="submit"
                        className="w-1/2 border-0 outline-0 text-base rounded-full p-4 bg-text text-bg shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] transition-all duration-200 ease-in-out cursor-pointer hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF]"
                    >
                        同意して登録
                    </button>
                </div>
            </form>
        </div>
    )
}