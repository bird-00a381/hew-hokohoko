'use client'

import Link from 'next/link'
import Image from 'next/image'
import {  UserMinus } from 'lucide-react'
// import { UserPlus, UserMinus } from 'lucide-react'

export default function Followers() {
    const followers = [
        { id: 1, name: "ユーザー1", image: "/placeholder.svg?height=100&width=100&text=👤" },
        { id: 2, name: "ユーザー2", image: "/placeholder.svg?height=100&width=100&text=👤" },
        { id: 3, name: "ユーザー3", image: "/placeholder.svg?height=100&width=100&text=👤" },
        { id: 4, name: "ユーザー4", image: "/placeholder.svg?height=100&width=100&text=👤" },
    ]

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-text text-center my-8">フォロワー</h1>
            <div className="grid gap-5">
                {followers.map((follower) => (
                    <div key={follower.id} className="flex items-center justify-between bg-background rounded-2xl shadow-neumorph p-5">
                        <Link href={`/app/(user)/user/${follower.id}`} className="flex items-center space-x-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden shadow-neumorph">
                                <Image
                                    src={follower.image}
                                    alt={follower.name}
                                    width={64}
                                    height={64}
                                    className="object-cover"
                                />
                            </div>
                            <span className="text-lg font-medium text-text">{follower.name}</span>
                        </Link>
                        <button className="flex items-center space-x-2 px-4 py-2 bg-background text-text rounded-full shadow-neumorph hover:shadow-input focus:shadow-input-focus transition-all duration-300">
                            <UserMinus size={20} />
                            <span>フォロー解除</span>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}