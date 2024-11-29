import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-[#EBECF0] p-5 text-center rounded-[99px] shadow-[-5px_-5px_20px_#FFF,_5px_5px_20px_#BABECC] w-full max-w-[1200px] mx-auto my-[50px] box-border">
            <div className="mb-5">
                <Link href="/" className="text-[#61677C] no-underline mx-2.5">ほこほこ</Link>
                <Link href="/register" className="text-[#61677C] no-underline mx-2.5">会員登録</Link>
                <Link href="/login" className="text-[#61677C] no-underline mx-2.5">ログイン</Link>
                <Link href="/search" className="text-[#61677C] no-underline mx-2.5">アイテム一覧</Link>
                <Link href="/listing" className="text-[#61677C] no-underline mx-2.5">出品</Link>
                <Link href="/mypage" className="text-[#61677C] no-underline mx-2.5">マイページ</Link>
                <Link href="#" className="text-[#61677C] no-underline mx-2.5">お問い合わせ</Link>
            </div>
            <div className="text-[#61677C] text-sm">
                © 2024 ほこほこ All rights reserved.
            </div>
        </footer>
    )
}