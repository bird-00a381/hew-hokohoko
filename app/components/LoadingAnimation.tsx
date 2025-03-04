"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function LoadingAnimation() {
    const [currentImage, setCurrentImage] = useState(1)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev === 1 ? 2 : 1))
        }, 500) // 0.5 seconds interval

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="min-h-[300px] w-full flex items-center justify-center py-10">
            <div className="relative w-24 h-24 md:w-32 md:h-32">
                <div className={`absolute inset-0 ${currentImage === 1 ? "opacity-100" : "opacity-0"}`}>
                    <Image src="/images/loading-1.png" alt="Loading" width={128} height={128} className="rounded-full" />
                </div>
                <div className={`absolute inset-0 ${currentImage === 2 ? "opacity-100" : "opacity-0"}`}>
                    <Image src="/images/loading-2.png" alt="Loading" width={128} height={128} className="rounded-full" />
                </div>
            </div>
        </div>
    )
}

