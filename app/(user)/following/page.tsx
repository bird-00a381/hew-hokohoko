'use client'
import Image from 'next/image'
// import Link from 'next/link'
import { PackagePlus } from 'lucide-react'

export default function FollowingList() {
    const following = [
        { name: "まんごー太郎", image: "/placeholder.svg?height=40&width=40&text=👤" },
        { name: "焼きみかん貞夫", image: "/placeholder.svg?height=40&width=40&text=👤" },
        { name: "究極のプリン体", image: "/placeholder.svg?height=40&width=40&text=👤" },
        { name: "マスクメロン大佐", image: "/placeholder.svg?height=40&width=40&text=👤" },
        { name: "KALDIのジャーキー", image: "/placeholder.svg?height=40&width=40&text=👤" },
    ]

    return (
        <div className="min-h-screen flex flex-col bg-bg">
            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="bg-bg rounded-[20px] shadow-neumorph p-8 mb-8">
                    <div className="flex items-center mb-8">
                        <div className="w-32 h-32 rounded-full overflow-hidden shadow-neumorph mr-8">
                            <Image src="/placeholder.svg?height=128&width=128&text=👤" alt="User Avatar" width={128} height={128} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-text mb-2">コプなめCAT</h1>
                            <div className="flex space-x-4 text-text">
                                <span>3 出品数</span>
                                <span>13 フォロー中</span>
                                <span>4 フォロワー</span>
                            </div>
                            <button className="mt-4 px-6 py-2 bg-text text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active flex items-center">
                                <PackagePlus size={20} className="mr-2" />
                                フォローする
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-bg rounded-[20px] shadow-neumorph p-8">
                    <h2 className="text-2xl font-bold text-text mb-6">フォロー中</h2>
                    <ul className="space-y-6">
                        {following.map((user, index) => (
                            <li key={index} className="flex items-center justify-between border-b border-[#BABECC] pb-4 last:border-b-0">
                                <div className="flex items-center">
                                    <Image src={user.image} alt={user.name} width={40} height={40} className="rounded-full mr-4" />
                                    <span className="text-text">{user.name}</span>
                                </div>
                                <button className="px-4 py-2 bg-text text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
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