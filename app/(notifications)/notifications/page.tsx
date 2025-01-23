import Image from 'next/image'

const notifications = [
    { id: 1, avatar: '/images/user_01.jpg', message: 'コップハンドメイド☆さんがあなたのアイテムにいいねしました。' },
    { id: 2, avatar: '/images/user_01.jpg', message: 'あなたのアイテムに焼きとうもろこし農家さんがコメントしました。' },
    { id: 3, avatar: '/images/user_01.jpg', message: '猫のおもちゃさんがあなたのアイテムにいいねしました。' },
    { id: 4, avatar: '/images/user_01.jpg', message: 'コプなめ次郎さんがあなたのアイテムにいいねしました。' },
]

export default function NotificationsPage() {
    return (
        <main className="max-w-4xl mx-auto p-4">
            <div className="bg-bg rounded-3xl p-8 shadow-neumorph">
                <h1 className="text-4xl text-text mb-8 text-center">お知らせ</h1>
                <ul className="space-y-4">
                    {notifications.map((notification) => (
                        <li key={notification.id} className="flex items-center p-4 bg-bg rounded-full shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active transition-all duration-200 ease-in-out cursor-pointer appearance-none">
                            <Image src={notification.avatar} alt="" width={40} height={40} className="rounded-full mr-4" />
                            <span className="text-text">{notification.message}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    )
}

