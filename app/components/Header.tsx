"use client"

import type React from "react"

import Link from "next/link"
import {useRouter} from "next/navigation"
import {Search, Bell, User, PackagePlus, LogIn, Menu, X} from "lucide-react"
import {useEffect, useState} from "react"
import type {UserType} from "@/app/models/User"
import fetchUser from "@/app/utlis/user/fetchUser"

export default function Header() {
    const [loginUserData, setLoginUserData] = useState<UserType | null>(null)
    const [searchQuery, setSearchQuery] = useState("")
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const router = useRouter()

    useEffect(() => {
        const token = localStorage.getItem("token")

        if (token) {
            const fetchUserData = async () => {
                const response = await fetchUser(token)
                if (response !== null) {
                    setLoginUserData(response)
                }
            }
            fetchUserData()
        }
    }, [])

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }

    return (
        <header
            className="relative bg-bg md:rounded-full rounded-b-[32px] shadow-neumorph w-full max-w-[1200px] mx-auto mb-5 md:my-10 box-border">
            <div className="flex justify-between items-center px-4 md:px-8 py-4">
                <Link href="/" className="text-2xl mr-2 md:text-4xl font-bold text-text no-underline md:hover:scale-110 transition-transform duration-200">
                    ほこほこ
                </Link>
                <div className="flex items-center justify-end gap-3 md:gap-5 flex-1 max-w-[600px]">
                    <form onSubmit={handleSearch} className="relative flex-1">
                        <input
                            type="text"
                            placeholder="検索..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="border-0 outline-0 text-sm md:text-base rounded-full p-2 md:p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        />
                        <button
                            type="submit"
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-transparent border-none cursor-pointer p-1 shadow-none hover:shadow-none focus:shadow-none"
                        >
                            <Search size={24} className="text-text md:hover:scale-125 transition-transform duration-200"/>
                        </button>
                    </form>
                    <div className="flex items-center gap-3 md:gap-6">
                        <Link href="/notifications" className="text-text hidden md:block hover:scale-125 transition-transform duration-200">
                            <Bell size={24}/>
                        </Link>
                        {loginUserData ? (
                            <Link href="/listing" className="text-text hidden md:block hover:scale-125 transition-transform duration-200">
                                <PackagePlus size={24}/>
                            </Link>
                        ) : (
                            <Link href="/login" className="text-text hidden md:block hover:scale-125 transition-transform duration-200">
                                <LogIn size={24}/>
                            </Link>
                        )}
                        <Link href="/mypage" className="text-text hidden md:block hover:scale-125 transition-transform duration-200">
                            <User size={24}/>
                        </Link>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-text p-2">
                            {isMenuOpen ? <X size={24}/> : <Menu size={24}/>}
                        </button>
                    </div>
                </div>
            </div>

            {/* モバイルメニュー */}
            <div
                className={`
                        md:hidden 
                        overflow-hidden 
                        transition-all 
                        duration-300 
                        ease-in-out
                        ${isMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}
                    `}
            >
                <nav className="flex flex-col p-4 bg-bg rounded-b-[32px]">
                    <Link
                        href="/"
                        className="text-text py-3 px-4 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        トップページ
                    </Link>
                    <Link
                        href="/search"
                        className="text-text py-3 px-4 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        アイテム検索
                    </Link>
                    {loginUserData ? (
                        <>
                            <Link
                                href="/listing"
                                className="text-text py-3 px-4 rounded-lg transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                アイテム出品
                            </Link>
                            <Link
                                href="/mypage"
                                className="text-text py-3 px-4 rounded-lg transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                マイページ
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/register"
                                className="text-text py-3 px-4 rounded-lg transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                会員登録
                            </Link>
                            <Link
                                href="/login"
                                className="text-text py-3 px-4 rounded-lg transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                ログイン
                            </Link>
                        </>
                    )}
                    <Link
                        href="/inquiry"
                        className="text-text py-3 px-4 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        お問い合わせ
                    </Link>
                </nav>
            </div>
        </header>
    )
}

