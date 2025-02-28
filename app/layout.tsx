import type {Metadata} from 'next';
import {SpeedInsights} from "@vercel/speed-insights/next"
// import {Zen_Maru_Gothic} from 'next/font/google'
import './globals.css';
import Header from "@/app/components/Header";
import Footer from '@/app/components/Footer';
import './globals.css';

// const zenMaruGothic = Zen_Maru_Gothic({
//     subsets: ['latin'],
//     display: 'swap',
//     weight: ['300', '400', '500', '700', '900'],
// })

export const metadata: Metadata = {
    title: 'ほこほこ',
    description: '物々交換C to Cサービス',
    icons: {
        icon: '/icon.png',
    },
    openGraph: {
        title: 'ほこほこ',
        description: '物々交換C to Cサービス',
        images: '/og-image.png',
    },
};

export default function RootLayout({children}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ja">
        <body style={{fontFamily: "'Zen Maru Gothic', sans-serif"}}
              className="min-h-screen flex flex-col">
        {/* ヘッダー */}
        <Header/>

        {/* メインコンテンツ */}
        <main className="flex-1 w-full max-w-[1200px] mx-auto px-5">
            {children}
        </main>

        {/* フッター */}
        <Footer/>
        <SpeedInsights/>
        </body>
        </html>
    );
}


// import type {Metadata} from 'next'
// import {Zen_Maru_Gothic} from 'next/font/google'
// import './globals.css'
// import Header from "@/app/components/Header";
// import Footer from '@/app/components/Footer'
//
// const zenMaruGothic = Zen_Maru_Gothic({
//     subsets: ['latin'],
//     display: 'swap',
//     weight: ['300', '400', '500', '700', '900'],
// })
//
// export const metadata: Metadata = {
//     title: 'ほこほこ',
//     description: '物々交換C to Cサービス',
// }
//
// export default function RootLayout({
//                                        children,
//                                    }: {
//     children: React.ReactNode
// }) {
//     return (
//         <html lang="ja">
//         <body className={zenMaruGothic.className}>
//         <Header/>
//         <main className="max-w-[1200px] mx-auto">
//             {children}
//         </main>
//         <Footer/>
//         </body>
//         </html>
//     )
// }