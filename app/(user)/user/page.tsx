'use client'

import Link from 'next/link'
import Image from 'next/image'
import {UserPlus, MessageCircle} from 'lucide-react'
import {useState} from "react";

export default function UserProfile({params}: { params: Promise<{ id: string | null }> }) {
    const [userid, setUserid] = useState<string | null>(null)
    // Mock user data
    const response = async () => {
        const id = (await params)?.id
        setUserid(id)
    }
    response()

    const user = {
        id: userid,
        name: "ユーザー名",
        image: "/placeholder.svg?height=200&width=200&text=👤",
        followers: 100,
        following: 50,
    }

    const items = [
        {name: "アイテム1", image: "/placeholder.svg?height=150&width=150&text=🎁"},
        {name: "アイテム2", image: "/placeholder.svg?height=150&width=150&text=🎁"},
        {name: "アイテム3", image: "/placeholder.svg?height=150&width=150&text=🎁"},
        {name: "アイテム4", image: "/placeholder.svg?height=150&width=150&text=🎁"},
    ]

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-background rounded-3xl shadow-neumorph p-8 mb-8">
                <div className="flex flex-col items-center md:flex-row md:items-start md:space-x-8">
                    <div className="w-40 h-40 rounded-full overflow-hidden shadow-neumorph mb-4 md:mb-0">
                        <Image
                            src={user.image}
                            alt={user.name}
                            width={160}
                            height={160}
                            className="object-cover"
                        />
                    </div>
                    <div className="text-center md:text-left flex-grow">
                        <h1 className="text-3xl font-bold text-text mb-2">{user.name}</h1>
                        <div className="flex justify-center md:justify-start space-x-4 mb-4">
                            <Link href="/followers" className="text-text hover:underline">
                                {user.followers} フォロワー
                            </Link>
                            <Link href="/following" className="text-text hover:underline">
                                {user.following} フォロー中
                            </Link>
                        </div>
                        <div className="flex justify-center md:justify-start space-x-4">
                            <button
                                className="flex items-center space-x-2 px-4 py-2 bg-background text-text rounded-full shadow-neumorph hover:shadow-input focus:shadow-input-focus transition-all duration-300">
                                <UserPlus size={20}/>
                                <span>フォローする</span>
                            </button>
                            <button
                                className="flex items-center space-x-2 px-4 py-2 bg-background text-text rounded-full shadow-neumorph hover:shadow-input focus:shadow-input-focus transition-all duration-300">
                                <MessageCircle size={20}/>
                                <span>メッセージ</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-text mb-6">出品アイテム</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {items.map((item, index) => (
                    <div key={index} className="bg-background rounded-2xl shadow-neumorph p-4">
                        <div className="aspect-square rounded-xl overflow-hidden mb-2">
                            <Image
                                src={item.image}
                                alt={item.name}
                                width={150}
                                height={150}
                                className="object-cover w-full h-full"
                            />
                        </div>
                        <p className="text-sm font-medium text-text text-center">{item.name}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}