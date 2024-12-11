import Image from 'next/image'

const notifications = [
    { id: 1, avatar: '/images/item_01.png', message: 'コップハンドメイド☆さんがあなたの商品にいいねしました。' },
    { id: 2, avatar: '/images/item_01.png', message: 'あなたの商品に焼きとうもろこし農家さんがコメントしました。' },
    { id: 3, avatar: '/images/item_02.png', message: '猫のおもちゃさんがあなたの商品にいいねしました。' },
    { id: 4, avatar: '/images/item_04.jpg', message: 'コプなめ次郎さんがあなたの商品にいいねしました。' },
]

export default function NotificationsPage() {
    return (
        <main className="max-w-4xl mx-auto p-4">
            <div className="bg-bg rounded-3xl p-8 shadow-neumorph">
                <h1 className="text-3xl text-text mb-8 text-center">お知らせ</h1>
                <ul className="space-y-4">
                    {notifications.map((notification) => (
                        <li key={notification.id} className="flex items-center p-4 bg-bg rounded-2xl shadow-neumorph transition-opacity hover:opacity-80">
                            <Image src={notification.avatar} alt="" width={40} height={40} className="rounded-full mr-4" />
                            <span className="text-text">{notification.message}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    )
}

