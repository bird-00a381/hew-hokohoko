import Link from 'next/link'

export default function InquiryCompletePage() {
    return (

        <div className="max-w-2xl mx-auto text-center shadow-neumorph p-8 rounded-2xl">
            <h1 className="text-3xl font-bold mb-4">お問い合わせを受け付けました</h1>
            <p className="mb-8">ご連絡ありがとうございます。内容を確認の上、担当者よりご連絡させていただきます。</p>
            <Link href="/"
                  className="bg-bg text-text py-2 px-4 rounded-full shadow-btn hover:shadow-btn-hover active:shadow-btn-active transition duration-300">
                TOPに戻る
            </Link>
        </div>

    )
}

