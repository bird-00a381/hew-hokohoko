"use client"

import Image from 'next/image'
import React, {useEffect, useState} from 'react'
import {User} from 'lucide-react'
import detailItemSA from "@/app/utlis/item/detailItemSA";
import Link from "next/link";
import {ItemType} from "@/app/models/Item";
import fetchUserById from "@/app/utlis/user/fetchUserById";
import {UserType} from "@/app/models/User";
import fetchUser from "@/app/utlis/user/fetchUser";
import getConditionName from "@/app/utlis/item/getConditionName";
import getCategoryName from "@/app/utlis/item/getCategoryName";

const ItemInfo = ({params}: { params: Promise<{ id: string | null }> }) => {

    const unwrappedParams = React.use(params);
    const [detailItemsData, setDetailItemsData] = useState<ItemType | null>(null);
    const [listingUser, setListingUser] = useState<UserType | null>(null);
    const [loginUserData, setLoginUserData] = useState<UserType | null>(null);
    const [itemCondition, setItemCondition] = useState<string | null>('');
    const [itemCategory, setItemCategory] = useState<string | null>('');

    useEffect(() => {
        const token = localStorage.getItem('token');

        // ログイン中の場合
        if (token) {
            // ユーザー情報取得処理
            const fetchUserData = async () => {
                const response = await fetchUser(token);
                if (response !== null) {
                    setLoginUserData(response);
                }
            };
            fetchUserData();
        }
    }, []);

    useEffect(() => {
            try {
                const detailItem = async () => {
                    // console.log(typeof params?.id)
                    const response = await detailItemSA(unwrappedParams.id ? unwrappedParams.id.toString() : null);
                    const responseParse = response ? JSON.parse(response) : null;
                    if (responseParse) {
                        setDetailItemsData(responseParse);
                        const listingUser = await fetchUserById(responseParse.listingUserId);
                        if (listingUser) {
                            setListingUser(listingUser);
                        }
                    }
                }
                detailItem();
            } catch (err) {
                console.log(err)
            }
        }, [unwrappedParams.id]
    );

    useEffect(() => {
        if (detailItemsData?.itemCategory && detailItemsData.itemCondition) {
            setItemCategory(getCategoryName(detailItemsData.itemCategory));
        }
        if (detailItemsData?.itemCondition) {
            setItemCondition(getConditionName(detailItemsData.itemCondition));
        }
    }, [detailItemsData?.itemCategory, detailItemsData?.itemCondition]);

    return (
        <div>
            {/* メインコンテンツエリア */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
                {/* 画像エリア */}
                <div className="w-full">
                    <div className="grid grid-cols-1 gap-5">
                        <div className="relative w-full h-[300px] md:h-[500px] rounded-[10px] shadow-neumorph">
                            {detailItemsData?.itemImage && (
                                <Image
                                    src={detailItemsData.itemImage}
                                    alt="メイン画像"
                                    layout="fill"
                                    objectFit="cover"
                                    className="rounded-[10px]"
                                />
                            )}
                        </div>
                    </div>
                </div>

                {/* アイテム情報エリア */}
                <div className="relative p-3 md:p-5 flex flex-col justify-between">
                    <div className="mb-5">
                        <h2 className="text-2xl md:text-3xl font-bold mb-2">{detailItemsData?.itemName}</h2>
                    </div>
                    <div className="flex flex-col items-center gap-4 w-full">
                        {loginUserData && detailItemsData?.listingUserId?.toString() !== loginUserData._id.toString() ? (
                            <Link href={`/request/${detailItemsData?._id.toString()}`} className="w-full">
                                <button className="w-full p-4 font-medium bg-text text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                    交換を申請
                                </button>
                            </Link>
                        ) : loginUserData && detailItemsData?.listingUserId?.toString() === loginUserData._id.toString() ? (
                            <Link href={`/listing-edit/${detailItemsData?._id.toString()}`} className="w-full">
                                <button className="w-full p-4 font-medium bg-text text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                    出品情報を編集
                                </button>
                            </Link>
                        ) : (
                            <Link href="/login" className="w-full">
                                <button className="w-full p-4 font-medium bg-text text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                    ログインしてください
                                </button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* 出品者情報 */}
            <div className="bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
                <h2 className="text-xl mb-4 font-medium">出品者</h2>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 md:w-16 md:h-16 relative rounded-full shadow-neumorph">
                        <User className="w-6 h-6 md:w-8 md:h-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-text" />
                    </div>
                    <div>
                        <p className="font-medium mb-1">{listingUser?.username}</p>
                    </div>
                </div>
            </div>

            {/* アイテム詳細情報 */}
            <div className="bg-bg rounded-[20px] shadow-neumorph p-5">
                <h2 className="text-xl mb-4 font-medium">アイテムの情報</h2>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row border-b border-[#BABECC]">
                        <div className="font-medium w-full md:w-1/4 py-2 md:py-4">カテゴリ</div>
                        <div className="w-full md:w-3/4 py-2 md:py-4">{itemCategory}</div>
                    </div>
                    <div className="flex flex-col md:flex-row border-b border-[#BABECC]">
                        <div className="font-medium w-full md:w-1/4 py-2 md:py-4">アイテムの状態</div>
                        <div className="w-full md:w-3/4 py-2 md:py-4">{itemCondition}</div>
                    </div>
                    <div className="flex flex-col md:flex-row">
                        <div className="font-medium w-full md:w-1/4 py-2 md:py-4">アイテムの説明</div>
                        <div className="w-full md:w-3/4 py-2 md:py-4">{detailItemsData?.itemDesc}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ItemInfo