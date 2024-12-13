'use client'

import {useState} from 'react'

export default function InquiryPage() {
    const [selectedQuestion, setSelectedQuestion] = useState('')

    const faqData = {
        q1: "交換の流れは以下の通りです：1. アイテムを選択 2. 交換リクエストを送信 3. 相手が承認 4. 交換場所と日時を決定 5. 実際に交換",
        q2: "アカウントの削除は、マイページの設定から「アカウント削除」を選択し、指示に従って進めてください。",
        q3: "出品したアイテムの取り下げは、マイページの「出品中のアイテム」から該当のアイテムを選択し、「出品取り下げ」ボタンを押してください。"
    }

    return (
        <div className="max-w-2xl mx-auto bg-bg p-10 rounded-[20px] shadow-neumorph">
            <h1 className="text-3xl font-bold mb-8 text-center">お問い合わせ</h1>

            <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">よくある質問</h2>
                <select
                    className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-neumorph hover:shadow-btn-hover focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"
                    onChange={(e) => setSelectedQuestion(e.target.value)}
                    value={selectedQuestion}
                >
                    <option value="">質問を選択してください</option>
                    <option value="q1">交換の流れを教えてください</option>
                    <option value="q2">アカウントの削除方法は？</option>
                    <option value="q3">出品したアイテムを取り下げるには？</option>
                </select>
                {selectedQuestion && (
                    <div className="mt-4 p-4 border-0 outline-0 text-base rounded-2xl bg-bg mr-2 shadow-input w-full box-border transition-all duration-200 ease-in-out appearance-none">
                        {faqData[selectedQuestion as keyof typeof faqData]}
                    </div>
                )}
            </div>

            <div>
                <h2 className="text-2xl font-semibold mb-4">お問い合わせフォーム</h2>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block mb-1">お名前 <span className="text-red-500">※必須</span></label>
                        <input type="text" id="name" name="name" required
                               className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"/>
                    </div>
                    <div>
                        <label htmlFor="email" className="block mb-1">メールアドレス <span
                            className="text-red-500">※必須</span></label>
                        <input type="email" id="email" name="email" required
                               className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"/>
                    </div>
                    <div>
                        <label htmlFor="subject" className="block mb-1">件名</label>
                        <input type="text" id="subject" name="subject"
                               className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"/>
                    </div>
                    <div>
                        <label htmlFor="message" className="block mb-1">お問い合わせ内容 <span
                            className="text-red-500">※必須</span></label>
                        <textarea id="message" name="message" required
                                  className="border-0 outline-0 text-base rounded-2xl p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none h-32 resize-none"></textarea>
                    </div>
                    <div>
                        <button type="submit"
                                className="w-full border-0 outline-0 text-base rounded-full p-4 bg-text text-bg font-bold shadow-neumorph focus: transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active">送信
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

