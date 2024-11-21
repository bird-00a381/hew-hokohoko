import type {Metadata} from 'next'
import {Zen_Maru_Gothic} from 'next/font/google'
import './globals.css'
import Header from "@/app/components/Header";
import Footer from '@/app/components/Footer'

const zenMaruGothic = Zen_Maru_Gothic({
    subsets: ['latin'],
    display: 'swap',
    weight: ['300', '400', '500', '700', '900'],
})

export const metadata: Metadata = {
    title: 'ほこほこ',
    description: '物々交換C to Cサービス',
}

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <html lang="ja">
        <body className={zenMaruGothic.className}>
        <Header />
        <main className="max-w-[1200px] mx-auto px-4 py-8">
            {children}
        </main>
        <Footer/>
        </body>
        </html>
    )
}