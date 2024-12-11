import Link from 'next/link'
import { Search, Bell, Heart, User } from 'lucide-react'

export default function Header() {
    return (
        <header className="flex justify-between items-center px-8 py-4 bg-bg rounded-[99px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] w-full max-w-[1200px] mx-auto my-[50px] box-border">
            <Link href="/" className="text-[36px] font-bold text-text no-underline">
                ほこほこ
            </Link>
            <div className="flex items-center justify-end gap-6 flex-1 max-w-[600px]">
                <div className="relative flex-1">
                    <input
                        type="text"
                        placeholder="検索..."
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                    />
                    <Link href="/search" className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <Search className="text-text" />
                    </Link>
                </div>
                <div className="flex items-center gap-6">
                    <Link href="/notifications" className="text-text">
                        <Bell size={24} />
                    </Link>
                    <Link href="/mypage#faveslistid" className="text-text">
                        <Heart size={24} />
                    </Link>
                    <Link href="/mypage" className="text-text">
                        <User size={24} />
                    </Link>
                </div>
            </div>
        </header>
    )
}