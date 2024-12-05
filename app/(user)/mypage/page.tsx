'use client'

// import Link from 'next/link'
import Image from 'next/image'
import { PlusCircle, Heart, Zap, Edit } from 'lucide-react'

export default function MyPage() {
    const listedItems = [
        { name: "出品商品1", image: "/placeholder.svg?height=150&width=150&text=🎁" },
        { name: "出品商品2", image: "/placeholder.svg?height=150&width=150&text=🎁" },
        { name: "出品商品3", image: "/placeholder.svg?height=150&width=150&text=🎁" },
        { name: "出品商品4", image: "/placeholder.svg?height=150&width=150&text=🎁" },
    ]

    const wishlistItems = [
        { name: "欲しいアイテム1", image: "/placeholder.svg?height=150&width=150&text=💖" },
        { name: "欲しいアイテム2", image: "/placeholder.svg?height=150&width=150&text=💖" },
        { name: "欲しいアイテム3", image: "/placeholder.svg?height=150&width=150&text=💖" },
        { name: "欲しいアイテム4", image: "/placeholder.svg?height=150&width=150&text=💖" },
    ]

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-background rounded-3xl shadow-neumorph p-8 mb-8">
                <div className="flex flex-col items-center md:flex-row md:items-start md:space-x-8">
                    <div className="w-40 h-40 rounded-full overflow-hidden shadow-neumorph mb-4 md:mb-0">
                        <Image
                            src="/placeholder.svg?height=160&width=160&text=👤"
                            alt="ユーザーアイコン"
                            width={160}
                            height={160}
                            className="object-cover"
                        />
                    </div>
                    <div className="text-center md:text-left flex-grow">
                        <h1 className="text-3xl font-bold text-text mb-2">ニックネーム</h1>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4">
                            <button className="flex items-center space-x-2 px-4 py-2 bg-background text-text rounded-full shadow-neumorph hover:shadow-neumorph-inset transition-all duration-300">
                                <Edit size={20} />
                                <span>プロフィール編集</span>
                            </button>
                            <button className="flex items-center space-x-2 px-4 py-2 bg-background text-text rounded-full shadow-neumorph hover:shadow-neumorph-inset transition-all duration-300">
                                <PlusCircle size={20} />
                                <span>出品する</span>
                            </button>
                            <button className="flex items-center space-x-2 px-4 py-2 bg-background text-text rounded-full shadow-neumorph hover:shadow-neumorph-inset transition-all duration-300">
                                <Heart size={20} />
                                <span>欲しいアイテムを追加</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-10">
                <h2 className="text-2xl font-bold text-text mb-6">出品したアイテム</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {listedItems.map((item, index) => (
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
                            <p className="text-sm font-medium text-text text-center mb-2">{item.name}</p>
                            <button className="w-full flex items-center justify-center px-3 py-1 bg-background text-text text-xs rounded-full shadow-neumorph hover:shadow-neumorph-inset transition-all duration-300">
                                <Zap className="mr-1" size={12} />
                                ブースト
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-text mb-6">欲しいアイテム</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {wishlistItems.map((item, index) => (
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
        </div>
    )
}