"use client"

import Image from "next/image"
import React, {useEffect, useState, useCallback} from "react"
import Link from "next/link"
import fetchOrderByUser from "@/app/utlis/order/fetchOrdersByUser"
import fetchItemsByIds from "@/app/utlis/item/fetchItemsByIds"
import type {OrderType} from "@/app/models/Order"
import type {ItemType} from "@/app/models/Item"
import BackButton from "@/app/components/BackButton";

export default function NotificationsPage() {
    const [requestData, setRequestData] = useState<
        {
            listingItem: ItemType
            requestItem: ItemType
            orderId: string
        }[]
    >([])

    // 注文からアイテムデータを取得する関数
    const mapRequestData = useCallback(async (orders: OrderType[]) => {
        const itemIds = Array.from(new Set(orders.flatMap((order) => [order.listingItemId, order.requestItemId])))
        const itemsMap = await fetchItemsByIds(itemIds)
        if (itemsMap === null) return null
        return orders
            .map((order) => {
                const listingItem = itemsMap.find((item) => item._id.toString() === order.listingItemId)
                const requestItem = itemsMap.find((item) => item._id.toString() === order.requestItemId)

                if (!listingItem || !requestItem) return null
                return {listingItem, requestItem, orderId: order._id.toString()}
            })
            .filter((req) => req !== null)
    }, [])

    useEffect(() => {
        const token = localStorage.getItem("token")

        if (token) {
            const fetchData = async () => {
                const requestDataResponse = await fetchOrderByUser(token)

                if (requestDataResponse !== null) {
                    const data = await mapRequestData(requestDataResponse)
                    if (data !== null) setRequestData(data)
                }
            }
            fetchData()
        }
    }, [mapRequestData])

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-bg rounded-3xl p-8 shadow-neumorph">
                <h1 className="text-3xl md:text-5xl text-text mb-8 text-center">お知らせ</h1>
                <ul className="space-y-4">
                    {requestData.length === 0 ? (
                        <li className="text-center text-text">お知らせはありません。</li>
                    ) : (
                        requestData.map((request) => (
                            <Link href={`/request-approval/${request.orderId}`} key={request.orderId}>
                                <li className="flex items-center p-4 mt-4 bg-bg rounded-xl shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active transition-all duration-200 ease-in-out cursor-pointer appearance-none">
                                    <div className="w-10 h-10 rounded-full overflow-hidden mr-4">
                                        <Image
                                            src={request.requestItem?.itemImage || "/placeholder.svg"}
                                            alt={request.requestItem.itemName}
                                            width={40}
                                            height={40}
                                            className="object-cover w-full h-full"
                                        />
                                    </div>
                                    <span className="text-text">
                                        あなたの「{request.listingItem.itemName}」に対して「{request.requestItem.itemName}」との交換リクエストが届いています。
                                    </span>
                                </li>
                            </Link>
                        ))
                    )}
                </ul>
            </div>
            <BackButton/>
        </div>
    )
}

