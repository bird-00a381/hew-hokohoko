'use client'

import Image from 'next/image'
// import Link from 'next/link'
import { PlusCircle } from 'lucide-react'

export default function FollowingList() {
    const following = [
        { name: "まんごー太郎", image: "/placeholder.svg?height=40&width=40&text=👤" },
        { name: "焼きみかん貞夫", image: "/placeholder.svg?height=40&width=40&text=👤" },
        { name: "究極のプリン体", image: "/placeholder.svg?height=40&width=40&text=👤" },
        { name: "マスクメロン大佐", image: "/placeholder.svg?height=40&width=40&text=👤" },
        { name: "KALDIのジャーキー", image: "/placeholder.svg?height=40&width=40&text=👤" },
    ]

    return (
        <div className="min-h-screen flex flex-col bg-[#EBECF0]">
            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="bg-[#EBECF0] rounded-[20px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] p-8 mb-8">
                    <div className="flex items-center mb-8">
                        <div className="w-32 h-32 rounded-full overflow-hidden shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] mr-8">
                            <Image src="/placeholder.svg?height=128&width=128&text=👤" alt="User Avatar" width={128} height={128} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-[#61677C] mb-2">コプなめCAT</h1>
                            <div className="flex space-x-4 text-[#61677C]">
                                <span>3 出品数</span>
                                <span>13 フォロー中</span>
                                <span>4 フォロワー</span>
                            </div>
                            <button className="mt-4 px-6 py-2 bg-[#61677C] text-[#EBECF0] rounded-full shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] transition-all duration-200 hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF] flex items-center">
                                <PlusCircle size={20} className="mr-2" />
                                フォローする
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-[#EBECF0] rounded-[20px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] p-8">
                    <h2 className="text-2xl font-bold text-[#61677C] mb-6">フォロー中</h2>
                    <ul className="space-y-6">
                        {following.map((user, index) => (
                            <li key={index} className="flex items-center justify-between border-b border-[#BABECC] pb-4 last:border-b-0">
                                <div className="flex items-center">
                                    <Image src={user.image} alt={user.name} width={40} height={40} className="rounded-full mr-4" />
                                    <span className="text-[#61677C]">{user.name}</span>
                                </div>
                                <button className="px-4 py-2 bg-[#61677C] text-[#EBECF0] rounded-full shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] transition-all duration-200 hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF]">
                                    フォロー中
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </main>
        </div>
    )
}