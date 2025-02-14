"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, Bell, User, PlusCircle, LogIn } from "lucide-react"
import { useEffect, useState } from "react"
import type { UserType } from "@/app/models/User"
import fetchUser from "@/app/utlis/user/fetchUser"

export default function Header() {
    const [loginUserData, setLoginUserData] = useState<UserType | null>(null)
    const [searchQuery, setSearchQuery] = useState("")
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
        <header className="flex justify-between items-center px-8 py-4 bg-bg rounded-full shadow-neumorph w-full max-w-[1200px] mx-auto my-[50px] box-border">
            <Link href="/" className="text-4xl font-bold text-text no-underline">
                ほこほこ
            </Link>
            <div className="flex items-center justify-end gap-6 flex-1 max-w-[600px]">
                <form onSubmit={handleSearch} className="relative flex-1">
                    <input
                        type="text"
                        placeholder="検索..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"
                    />
                    <button
                        type="submit"
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-transparent border-none cursor-pointer p-1 hover:bg-gray-200 rounded-full transition-colors duration-200"
                    >
                        <Search className="text-text" />
                    </button>
                </form>
                <div className="flex items-center gap-6">
                    <Link href="/notifications" className="text-text">
                        <Bell size={24} />
                    </Link>
                    {loginUserData ? (
                        <Link href="/listing" className="text-text">
                            <PlusCircle size={24} />
                        </Link>
                    ) : (
                        <Link href="/login" className="text-text">
                            <LogIn size={24} />
                        </Link>
                    )}
                    <Link href="/mypage" className="text-text relative">
                        <User size={24} className="text-text" />
                    </Link>
                </div>
            </div>
        </header>
    )
}

