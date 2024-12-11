import Link from 'next/link'
import { Search, Bell, Heart, User } from 'lucide-react'

export default function Header() {
    return (
        <header className="flex justify-between items-center px-8 py-4 bg-[#EBECF0] rounded-[99px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] w-full max-w-[1200px] mx-auto my-[50px] box-border">
            <Link href="/" className="text-[36px] font-bold text-[#61677C] no-underline">
                ほこほこ
            </Link>
            <div className="flex items-center justify-end gap-6 flex-1 max-w-[600px]">
                <div className="relative flex-1">
                    <input
                        type="text"
                        placeholder="検索..."
                        className="w-full"
                    />
                    <Link href="/search" className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <Search className="text-[#61677C]" />
                    </Link>
                </div>
                <div className="flex items-center gap-6">
                    <Link href="/notifications" className="text-[#61677C]">
                        <Bell size={24} />
                    </Link>
                    <Link href="/mypage#faveslistid" className="text-[#61677C]">
                        <Heart size={24} />
                    </Link>
                    <Link href="/mypage" className="text-[#61677C]">
                        <User size={24} />
                    </Link>
                </div>
            </div>
        </header>
    )
}