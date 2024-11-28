import Image from 'next/image'
import { Heart, MessageSquare, User } from 'lucide-react'

export default function ItemInfo() {
    return (
        <div>
            <div className="grid grid-cols-3 gap-6 bg-[#EBECF0] rounded-[20px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] p-5 mb-5">
                <div className="col-span-2">
                    <div className="grid grid-cols-4 gap-6 h-[550px]">
                        <div className="col-span-4 relative rounded-[10px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC]">
                            <Image
                                src="/images/info_01.jpg"
                                alt="メイン画像"
                                layout="fill"
                                objectFit="contain"
                                className="rounded-[10px]"
                            />
                        </div>
                        <div className="relative rounded-[10px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC]">
                            <Image
                                src="/images/info_02.jpg"
                                alt="サムネイル1"
                                layout="fill"
                                objectFit="contain"
                                className="rounded-[10px]"
                            />
                        </div>
                        <div className="relative rounded-[10px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC]">
                            <Image
                                src="/images/info_03.jpg"
                                alt="サムネイル2"
                                layout="fill"
                                objectFit="contain"
                                className="rounded-[10px]"
                            />
                        </div>
                        <div className="relative rounded-[10px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC]">
                            <Image
                                src="/images/info_04.jpg"
                                alt="サムネイル3"
                                layout="fill"
                                objectFit="contain"
                                className="rounded-[10px]"
                            />
                        </div>
                    </div>
                </div>
                <div className="relative p-5">
                    <div className="mb-5">
                        <h2 className="text-xl font-bold mb-2">譲りたいアイテム名</h2>
                        <p>アイテム名が入ります。</p>
                    </div>
                    <button className="absolute bottom-0 w-full p-4 bg-[#61677C] text-[#EBECF0] rounded-[320px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] transition-all duration-200 hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF]">
                        交換申請
                    </button>
                    <div className="absolute right-0 bottom-16 flex">
            <span className="flex items-center mx-2">
              <Heart className="text-[#61677C]" />
              <span className="ml-1">1</span>
            </span>
                        <span className="flex items-center mx-2">
              <MessageSquare className="text-[#61677C]" />
              <span className="ml-1">2</span>
            </span>
                    </div>
                </div>
            </div>

            <div className="bg-[#EBECF0] rounded-[20px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] p-5 mb-5">
                <h2 className="text-xl mb-4">出品者</h2>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 relative rounded-full shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC]">
                        <User className="w-8 h-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#61677C]" />
                    </div>
                    <div>
                        <p className="font-bold mb-1">ユーザー名</p>
                        <p className="text-sm text-[#61677C]">登録日: 2024年1月1日</p>
                    </div>
                </div>
            </div>

            <div className="bg-[#EBECF0] rounded-[20px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] p-5">
                <h2 className="text-xl mb-4">商品の情報</h2>
                <table className="w-full">
                    <tbody>
                    <tr className="border-b border-[#BABECC]">
                        <th className="py-4 text-left w-1/4">カテゴリ</th>
                        <td className="py-4">カプセルトイ</td>
                    </tr>
                    <tr className="border-b border-[#BABECC]">
                        <th className="py-4 text-left">商品の状態</th>
                        <td className="py-4">新品・未使用</td>
                    </tr>
                    <tr>
                        <th className="py-4 text-left align-top">商品の説明</th>
                        <td className="py-4">
                            商品の説明が入ります。商品の説明が入ります。商品の説明が入ります。
                            商品の説明が入ります。商品の説明が入ります。商品の説明が入ります。
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}