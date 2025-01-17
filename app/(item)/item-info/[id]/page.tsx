"use client"

import Image from 'next/image'
import React from 'react'
import {Heart, MessageSquare, User} from 'lucide-react'
import {useEffect, useState} from "react";
import detailItemSA from "@/app/utlis/item/detailItemSA";

const ItemInfo = ({params}: { params: Promise<{ id: string | null }> }) => {
    const unwrappedParams = React.use(params)

    const [detailItemsData, setDetailItemsData] = useState<{ itemName?: string; itemDesc?: string } | null>(null)
    console.log(detailItemsData)
    useEffect(() => {
            try {
                const detailItem = async () => {
                    // console.log(typeof params?.id)
                    const response = await detailItemSA(unwrappedParams.id ? unwrappedParams.id.toString() : null)
                    const responseParse = response ? JSON.parse(response) : null;
                    setDetailItemsData(responseParse)
                    console.log(responseParse)
                }
                detailItem()
            } catch (err) {
                console.log(err)
            }
        }, [unwrappedParams.id]
    )

    return (
        <div>
            <div className="grid grid-cols-3 gap-6 bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
                <div className="col-span-2">
                    <div className="grid grid-cols-4 gap-6 h-[550px]">
                        <div className="col-span-4 relative rounded-[10px] shadow-neumorph">
                            <Image
                                src="/images/item_00.jpg"
                                alt="メイン画像"
                                layout="fill"
                                objectFit="contain"
                                className="rounded-[10px]"
                            />
                        </div>
                        <div className="relative rounded-[10px] shadow-neumorph">
                            <Image
                                src="/images/item_00.jpg"
                                alt="サムネイル1"
                                layout="fill"
                                objectFit="contain"
                                className="rounded-[10px]"
                            />
                        </div>
                        <div className="relative rounded-[10px] shadow-neumorph">
                            <Image
                                src="/images/item_00.jpg"
                                alt="サムネイル2"
                                layout="fill"
                                objectFit="contain"
                                className="rounded-[10px]"
                            />
                        </div>
                        <div className="relative rounded-[10px] shadow-neumorph">
                            <Image
                                src="/images/item_00.jpg"
                                alt="サムネイル3"
                                layout="fill"
                                objectFit="contain"
                                className="rounded-[10px]"
                            />
                        </div>
                        <div className="relative rounded-[10px] shadow-neumorph">
                            <Image
                                src="/images/item_00.jpg"
                                alt="サムネイル3"
                                layout="fill"
                                objectFit="contain"
                                className="rounded-[10px]"
                            />
                        </div>
                    </div>
                </div>
                <div className="relative p-5 flex flex-col justify-between">
                    <div className="mb-5">
                        <h2 className="text-xl font-bold mb-2">{detailItemsData?.itemName}</h2>
                        {/*<p>アイテム名が入ります。</p>*/}
                    </div>
                    <div className="flex flex-col items-center gap-4">
                        <div className="flex justify-end w-full">
                            <span className="flex items-center mx-2">
                                <Heart className="text-text"/>
                                <span className="ml-1">1</span>
                            </span>
                            <span className="flex items-center mx-2">
                                <MessageSquare className="text-text"/>
                                <span className="ml-1">2</span>
                            </span>
                        </div>
                        <button
                            className="w-full p-4 bg-text text-bg rounded-[320px] shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                            交換申請
                        </button>
                    </div>
                </div>


            </div>

            <div className="bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
                <h2 className="text-xl mb-4">出品者</h2>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 relative rounded-full shadow-neumorph">
                        <User
                            className="w-8 h-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-text"/>
                    </div>
                    <div>
                        <p className="font-bold mb-1">{detailItemsData?.userName}</p>
                        <p className="text-sm text-text">登録日: 2024年1月1日</p>
                    </div>
                </div>
            </div>

            <div className="bg-bg rounded-[20px] shadow-neumorph p-5">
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
                            {detailItemsData?.itemDesc}
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ItemInfo