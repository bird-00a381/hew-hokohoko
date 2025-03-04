"use client"

import Link from "next/link"
import {useEffect, useState} from "react"
import type {UserType} from "@/app/models/User"
import {Home, Search, PackagePlus, Bell, User} from "lucide-react"

export default function Footer() {
    const [loginUserData, setLoginUserData] = useState<UserType | null>(null)

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (token) {
            setLoginUserData(JSON.parse(token))
        }
    }, [])

    return (
        <footer
            className="bg-bg p-5 text-center md:rounded-full rounded-t-[32px] shadow-neumorph w-full max-w-[1200px] mx-auto mt-10 md:my-10 box-border">
            {/* デスクトップ表示 */}
            <div className="hidden md:block">
                <div className="mb-5">
                    {loginUserData ? (
                        <>
                            <Link href="/" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                トップページ
                            </Link>
                            <Link href="/search" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                アイテム検索
                            </Link>
                            <Link href="/listing" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                アイテム出品
                            </Link>
                            <Link href="/mypage" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                マイページ
                            </Link>
                            <Link href="/inquiry" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                お問い合わせ
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link href="/" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                トップページ
                            </Link>
                            <Link href="/register" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                会員登録
                            </Link>
                            <Link href="/login" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                ログイン
                            </Link>
                            <Link href="/search" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                アイテム検索
                            </Link>
                            <Link href="/mypage" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                マイページ
                            </Link>
                            <Link href="/inquiry" className="text-text no-underline mx-2.5 hover:text-opacity-70 transition-colors duration-200">
                                お問い合わせ
                            </Link>
                        </>
                    )}
                </div>
                <div className="text-text text-sm">© 2025 ほこほこ All rights reserved.</div>
            </div>

            {/* モバイル表示 */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-bg shadow-neumorph rounded-t-[32px] p-2">
                <div className="flex justify-around items-center">
                    <Link href="/" className="text-text p-2">
                        <Home size={24}/>
                    </Link>
                    <Link href="/search" className="text-text p-2">
                        <Search size={24}/>
                    </Link>
                    {loginUserData && (
                        <Link href="/listing" className="text-text p-2">
                            <PackagePlus size={24}/>
                        </Link>
                    )}
                    <Link href="/notifications" className="text-text p-2">
                        <Bell size={24}/>
                    </Link>
                    <Link href="/mypage" className="text-text p-2">
                        <User size={24}/>
                    </Link>
                </div>
            </div>
        </footer>
    )
}

