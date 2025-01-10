'use client'

// import Link from 'next/link'
import Image from 'next/image'
import {PlusCircle, Heart, Zap, Edit} from 'lucide-react'
import {useEffect, useState} from "react";
import fetchUser from "@/app/utlis/item/fetchUser";

export default function MyPage() {
    const [loginUserData, setLoginUserData] = useState(null)
    const listedItems = [
        {name: "出品商品1", image: "/images/item_01.jpg"},
        {name: "出品商品2", image: "/images/item_01.jpg"},
        {name: "出品商品3", image: "/images/item_01.jpg"},
        {name: "出品商品4", image: "/images/item_01.jpg"},
    ]

    const wishlistItems = [
        {name: "欲しいアイテム1", image: "/images/item_01.jpg"},
        {name: "欲しいアイテム2", image: "/images/item_01.jpg"},
        {name: "欲しいアイテム3", image: "/images/item_01.jpg"},
        {name: "欲しいアイテム4", image: "/images/item_01.jpg"},
    ]

    const token = localStorage.getItem('token')
    useEffect(() => {
        const fetchUserData = async () => {
            // ユーザー情報取得処理
            const response = await fetchUser(JSON.parse(token!))
            setLoginUserData(JSON.parse(response))
            console.log(JSON.parse(response))
        }
        fetchUserData()
    }, [])

    const handleLogout = () => {
        // ログアウト処理
        localStorage.removeItem('token')
        window.location.href = '/'
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-background rounded-3xl shadow-neumorph p-8 mb-8">
                <div className="flex flex-col items-center md:flex-row md:items-start md:space-x-8">
                    <div className="w-40 h-40 rounded-full overflow-hidden shadow-neumorph mb-4 md:mb-0">
                        <Image
                            src="/images/user_01.jpg"
                            alt="ユーザーアイコン"
                            width={160}
                            height={160}
                            className="object-cover"
                        />
                    </div>
                    <div className="text-center md:text-left flex-grow">
                        <h1 className="text-3xl font-bold text-text mb-4">{loginUserData !== null ? loginUserData?.username : <p>ログインしていません</p>}</h1>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4">
                            <button
                                className="flex items-center space-x-2 px-4 py-2 bg-background text-text rounded-full shadow-neumorph hover:shadow-input focus:shadow-input-focus transition-all duration-300">
                                <Edit size={20}/>
                                <span>プロフィール編集</span>
                            </button>
                            <button
                                className="flex items-center space-x-2 px-4 py-2 bg-background text-text rounded-full shadow-neumorph hover:shadow-input focus:shadow-input-focus transition-all duration-300">
                                <PlusCircle size={20}/>
                                <span>出品する</span>
                            </button>
                            <button
                                onClick={handleLogout}
                                className="py-3 px-4 rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active flex justify-between items-center text-[1.05rem] font-bold">
                                {/*<Heart size={20} />*/}
                                <span>ログアウト</span>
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
                            <button
                                className="w-full flex items-center justify-center px-3 py-1 bg-background text-text text-xs rounded-full shadow-neumorph hover:shadow-input focus:shadow-input-focus transition-all duration-300">
                                <Zap className="mr-1" size={12}/>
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