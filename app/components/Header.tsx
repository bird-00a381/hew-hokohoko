'use client'

import Link from 'next/link'
import { Search, Bell, Heart, User } from 'lucide-react'
import {useEffect, useState} from "react";
import {UserType} from "@/app/models/User";
import fetchUser from "@/app/utlis/item/fetchUser";

export default function Header() {

    const [loginUserData, setLoginUserData] = useState<UserType | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('token');

        // ログイン中の場合
        if (token) {
            // ユーザー情報取得処理
            const fetchUserData = async () => {
                const response = await fetchUser(JSON.parse(token!));
                if (response !== null) {
                    setLoginUserData(JSON.parse(response));
                }
            };
            fetchUserData();
        }
    }, []);

    return (
        <header className="flex justify-between items-center px-8 py-4 bg-bg rounded-full shadow-neumorph w-full max-w-[1200px] mx-auto my-[50px] box-border">
            <Link href="/" className="text-4xl font-bold text-text no-underline">
                ほこほこ
            </Link>
            <div className="flex items-center justify-end gap-6 flex-1 max-w-[600px]">
                <div className="relative flex-1">
                    <input
                        type="text"
                        placeholder="検索..."
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"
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
                    <Link href="/mypage" className="text-text relative">
                        <User size={24} className={loginUserData ? "text-blue-500" : "text-text"} />
                    </Link>
                </div>
            </div>
        </header>
    )
}