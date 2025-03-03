'use client'

// import { useState, useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function BackButton() {
    const router = useRouter()
    // const [showButton, setShowButton] = useState(false)

    // ホームページ以外で表示する
    // useEffect(() => {
    //     const isHomePage = window.location.pathname === '/'
    //     setShowButton(!isHomePage)
    // }, [])

    // 前のページに戻る
    const goBack = () => {
        router.back()
    }

    // if (!showButton) return null

    return (
        <button
            onClick={goBack}
            className="fixed bottom-[50px] left-8 z-50 p-4 rounded-full bg-bg shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active text-text hidden lg:block"
            aria-label="前のページに戻る"
        >
            <ArrowLeft size={24} />
        </button>
    )
}