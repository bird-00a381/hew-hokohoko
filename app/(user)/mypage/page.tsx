'use client'

// import Link from 'next/link'
import Image from 'next/image'
import {PlusCircle, LogOut, Zap, Edit} from 'lucide-react'
import {useEffect, useState} from "react";
import fetchUser from "@/app/utlis/item/fetchUser";
import ListingItem from "@/app/utlis/item/listingItem";
import fetchListedItems from "@/app/utlis/item/fetchListedItems";

export default function MyPage() {
    const [loginUserData, setLoginUserData] = useState(null);

    const [listedItems, setListedItems] = useState([
        {name: "出品アイテム1", image: "/images/item_01.jpg"},
        {name: "出品アイテム2", image: "/images/item_01.jpg"},
        {name: "出品アイテム3", image: "/images/item_01.jpg"},
        {name: "出品アイテム4", image: "/images/item_01.jpg"},
    ]);

    const [wishlistItems, setWishlistItems] = useState([
        {name: "欲しいアイテム1", image: "/images/item_01.jpg"},
        {name: "欲しいアイテム2", image: "/images/item_01.jpg"},
        {name: "欲しいアイテム3", image: "/images/item_01.jpg"},
        {name: "欲しいアイテム4", image: "/images/item_01.jpg"},
    ]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        console.log('token: ', token);

        if (token) {
            console.log('ログイン中');

            // ユーザー情報取得処理
            const fetchUserData = async () => {
                const response = await fetchUser(JSON.parse(token!));
                setLoginUserData(response !== null ? JSON.parse(response) : response);
                // console.log(JSON.parse(response))
            };
            fetchUserData();

            // ユーザーの出品アイテム取得処理
            const fetchListedItemData = async () => {
                const response = await fetchListedItems(JSON.parse(token!));
                console.log(response);
                if (response !== null) {
                    setListedItems(JSON.parse(response));
                }
            }
            fetchListedItemData();
        } else {
            console.log('ログインしていません');
            setLoginUserData(null);
        }
    }, []);



    const handleLogout = () => {
        // ログアウト処理
        localStorage.removeItem('token');
        // トップページにリダイレクト
        window.location.href = '/';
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
                        <div className="flex flex-wrap md:justify-start gap-4">
                            <button
                                className="flex items-center space-x-2">
                                <Edit size={20}/>
                                <span>プロフィール編集</span>
                            </button>
                            <button
                                className="flex items-center space-x-2">
                                <PlusCircle size={20}/>
                                <span>出品する</span>
                            </button>
                            <button
                                onClick={handleLogout}
                                className="flex items-center space-x-2">
                                <LogOut size={20} />
                                <span>ログアウト</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {
                loginUserData !== null && (
                    <>
                        <div className="mb-10">
                            <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">出品したアイテム</h2>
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
                                            <Zap className="mr-1" size={12} />
                                            ブースト
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">欲しいアイテム</h2>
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
                    </>
                )
            }

        </div>
    )
}