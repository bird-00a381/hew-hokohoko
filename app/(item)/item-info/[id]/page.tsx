"use client"

import Image from 'next/image'
import React, {useEffect, useState} from 'react'
import detailItemSA from "@/app/utlis/item/detailItemSA";
import Link from "next/link";
import {ItemType} from "@/app/models/Item";
import fetchUserById from "@/app/utlis/user/fetchUserById";
import {UserType} from "@/app/models/User";
import fetchUser from "@/app/utlis/user/fetchUser";
import ItemDetailInfo from "@/app/components/item/ItemDetailInfo";
import ListingUserInfo from "@/app/components/item/listingUserInfo";
import BackButton from "@/app/components/BackButton";

const ItemInfo = ({params}: { params: Promise<{ id: string | null }> }) => {

    const unwrappedParams = React.use(params);
    const [detailItemsData, setDetailItemsData] = useState<ItemType | null>(null);
    const [listingUser, setListingUser] = useState<UserType | null>(null);
    const [loginUserData, setLoginUserData] = useState<UserType | null>(null);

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
                                <button
                                    className="w-full p-4 font-medium bg-text text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                    交換を申請する
                                </button>
                            </Link>
                        ) : loginUserData && detailItemsData?.listingUserId?.toString() === loginUserData._id.toString() ? (
                            <Link href={`/listing-edit/${detailItemsData?._id.toString()}`} className="w-full">
                                <button
                                    className="w-full p-4 font-medium bg-text text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                    アイテム情報を変更する
                                </button>
                            </Link>
                        ) : (
                            <Link href="/login" className="w-full">
                                <button
                                    className="w-full p-4 font-medium bg-text text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                    ログインしてください
                                </button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* 出品者情報 */}
            <ListingUserInfo user={listingUser} title={'出品者'}/>

            {/* アイテム詳細情報 */}
            <ItemDetailInfo item={detailItemsData}/>

            <BackButton/>
        </div>
    )
}

export default ItemInfo