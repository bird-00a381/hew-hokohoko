"use client"

import Image from 'next/image'
import React from 'react'
import {User} from 'lucide-react'
import {useEffect, useState} from "react";
import Link from "next/link";
import {ItemType} from "@/app/models/Item";
import {UserType} from "@/app/models/User";
import fetchUser from "@/app/utlis/user/fetchUser";
import fetchOrderById from "@/app/utlis/order/fetchOrderById";
import fetchItemById from "@/app/utlis/item/fetchItemById";
import fetchUserById from "@/app/utlis/user/fetchUserById";
import {useRouter} from "next/navigation";

const ItemInfo = ({params}: { params: Promise<{ id: string | null }> }) => {

    const unwrappedParams = React.use(params);
    const router = useRouter();
    const orderId = unwrappedParams.id ? unwrappedParams.id.toString() : null;
    const [listingItem, setListingItem] = useState<ItemType | null>(null);
    const [requestItem, setRequestItem] = useState<ItemType | null>(null);
    const [listingUser, setListingUser] = useState<UserType | null>(null);

    const [loginUserData, setLoginUserData] = useState<UserType | null>(null);


    useEffect(() => {
        const token = localStorage.getItem('token');
        // ログイン中の場合
        if (token) {
            // ユーザー情報取得処理
            const fetchUserData = async () => {
                const user = await fetchUser(token);
                if (user !== null) {
                    setLoginUserData(user);
                }
            };
            fetchUserData();
        }
        try {
            const detailItem = async () => {
                if (orderId) {
                    const order = await fetchOrderById(orderId);
                    if (order?.orderStatus === 'pending_approval') {
                        if (order.listingUserId !== loginUserData?._id.toString()) {
                            console.log('所有者ではない')
                            // return router.push('/');
                        }
                        const listingItem = await fetchItemById(order.listingItemId);
                        const requestItem = await fetchItemById(order.requestItemId);
                        const listingUser = await fetchUserById(order.listingUserId);

                        if (listingItem && requestItem && listingUser) {
                            setListingItem(listingItem);
                            setRequestItem(requestItem);
                            setListingUser(listingUser);
                        }
                    } else {
                        console.log('承認待ちではない')
                        // return router.push('/');
                    }
                }
            }
            detailItem();
        } catch (err) {
            console.log(err)
        }
        }, [orderId, router, loginUserData]
    );

    return (
        <div>
            <div className="grid grid-cols-2 gap-6 bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
                <div className="col-span-1">
                    <div className="grid grid-cols-4 gap-6 h-[100px]">
                        <div className="col-span-4 relative rounded-[10px] shadow-neumorph">
                            {
                                listingItem?.itemImage &&
                                <Image
                                    src={listingItem.itemImage}
                                    alt="メイン画像"
                                    layout="fill"
                                    objectFit="cover"
                                    className="rounded-[10px]"
                                />
                            }
                        </div>
                    </div>
                </div>
                <div className="relative p-5 flex flex-col justify-between">
                    <div className="mb-5">
                        <p>出品したアイテム</p>
                        <h2 className="text-xl font-bold mb-2">{listingItem?.itemName}</h2>
                        {/*<p>アイテム名が入ります。</p>*/}
                    </div>
                </div>


            </div><div className="grid grid-cols-2 gap-6 bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
                <div className="col-span-1">
                    <div className="grid grid-cols-4 gap-6 h-[500px]">
                        <div className="col-span-4 relative rounded-[10px] shadow-neumorph">
                            {
                                requestItem?.itemImage &&
                                <Image
                                    src={requestItem.itemImage}
                                    alt="メイン画像"
                                    layout="fill"
                                    objectFit="cover"
                                    className="rounded-[10px]"
                                />
                            }
                        </div>
                        {/*<div className="relative rounded-[10px] shadow-neumorph">*/}
                        {/*    <Image*/}
                        {/*        src="/images/item_00.jpg"*/}
                        {/*        alt="サムネイル1"*/}
                        {/*        layout="fill"*/}
                        {/*        objectFit="contain"*/}
                        {/*        className="rounded-[10px]"*/}
                        {/*    />*/}
                        {/*</div>*/}
                        {/*<div className="relative rounded-[10px] shadow-neumorph">*/}
                        {/*    <Image*/}
                        {/*        src="/images/item_00.jpg"*/}
                        {/*        alt="サムネイル2"*/}
                        {/*        layout="fill"*/}
                        {/*        objectFit="contain"*/}
                        {/*        className="rounded-[10px]"*/}
                        {/*    />*/}
                        {/*</div>*/}
                        {/*<div className="relative rounded-[10px] shadow-neumorph">*/}
                        {/*    <Image*/}
                        {/*        src="/images/item_00.jpg"*/}
                        {/*        alt="サムネイル3"*/}
                        {/*        layout="fill"*/}
                        {/*        objectFit="contain"*/}
                        {/*        className="rounded-[10px]"*/}
                        {/*    />*/}
                        {/*</div>*/}
                        {/*<div className="relative rounded-[10px] shadow-neumorph">*/}
                        {/*    <Image*/}
                        {/*        src="/images/item_00.jpg"*/}
                        {/*        alt="サムネイル3"*/}
                        {/*        layout="fill"*/}
                        {/*        objectFit="contain"*/}
                        {/*        className="rounded-[10px]"*/}
                        {/*    />*/}
                        {/*</div>*/}
                    </div>
                </div>
                <div className="relative p-5 flex flex-col justify-between">
                    <div className="mb-5">
                        <h2 className="text-xl font-bold mb-2">{requestItem?.itemName}</h2>
                        {/*<p>アイテム名が入ります。</p>*/}
                    </div>
                    <div className="flex flex-col items-center gap-4">
                        {/*<div className="flex justify-end w-full">*/}
                        {/*    <span className="flex items-center mx-2">*/}
                        {/*        <Heart className="text-text"/>*/}
                        {/*        <span className="ml-1">1</span>*/}
                        {/*    </span>*/}
                        {/*    <span className="flex items-center mx-2">*/}
                        {/*        <MessageSquare className="text-text"/>*/}
                        {/*        <span className="ml-1">2</span>*/}
                        {/*    </span>*/}
                        {/*</div>*/}

                        <Link href={`/request/${requestItem?._id.toString()}`} className="block w-full">
                            <button
                                className="w-full p-4 bg-text text-bg rounded-[320px] shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                承諾する
                            </button>
                        </Link>
                        <Link href={`/request/${requestItem?._id.toString()}`} className="block w-full">
                            <button
                                className="w-full p-4 bg-red-400 text-bg rounded-[320px] shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                お断り
                            </button>
                        </Link>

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
                        <p className="font-bold mb-1">{listingUser?.username}</p>
                        {/*<p className="font-bold mb-1">アイテム画像 : </p>*/}
                        {/*<Image src={detailItemsData?.itemImage} width={377} height={377} alt={"選択した商品画像"}/>*/}
                        <p className="text-sm text-text">登録日: 2024年1月1日</p>
                    </div>
                </div>
            </div>

            <div className="bg-bg rounded-[20px] shadow-neumorph p-5">
                <h2 className="text-xl mb-4">アイテムの情報</h2>
                <table className="w-full">
                    <tbody>
                    <tr className="border-b border-[#BABECC]">
                        <th className="py-4 text-left w-1/4">カテゴリ</th>
                        <td className="py-4"></td>
                    </tr>
                    <tr className="border-b border-[#BABECC]">
                        <th className="py-4 text-left">アイテムの状態</th>
                        <td className="py-4"></td>
                    </tr>
                    <tr>
                        <th className="py-4 text-left align-top">アイテムの説明</th>
                        <td className="py-4">
                            {requestItem?.itemDesc}
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ItemInfo