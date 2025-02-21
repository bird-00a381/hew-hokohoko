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
import listingCancelOrder from "@/app/utlis/order/listingCancelOrder";
import approvalOrder from "@/app/utlis/order/approvalOrder";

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
    }, []); // 初回のみ実行

    useEffect(() => {
        if (!loginUserData || !orderId) return; // ログイン情報が取得できるまで待つ

        const fetchOrderDetails = async () => {
            try {
                const order = await fetchOrderById(orderId);
                if (order?.orderStatus === 'pending_approval') {
                    if (order.listingUserId !== loginUserData._id.toString()) {
                        return router.push('/');
                    }

                    const [listingItem, requestItem, listingUser] = await Promise.all([
                        fetchItemById(order.listingItemId),
                        fetchItemById(order.requestItemId),
                        fetchUserById(order.listingUserId),
                    ]);

                    if (listingItem && requestItem && listingUser) {
                        setListingItem(listingItem);
                        setRequestItem(requestItem);
                        setListingUser(listingUser);
                    }
                } else {
                    return router.push('/');
                }
            } catch (err) {
                console.log(err);
            }
        };

        fetchOrderDetails();
    }, [orderId, loginUserData, router]); // loginUserData が取得されたら実行

    const handleApprovalClick = (e: React.MouseEvent) => {
        e.preventDefault();
        const isApproval = window.confirm('本当に承認しますか？');
        if (isApproval && loginUserData && orderId) {
            const approval = async () => {
                const result = await approvalOrder(loginUserData?._id.toString(), orderId);
                if (result) {
                    window.alert('リクエストを承認しました。');
                    router.push('/');
                }
            }
            approval();
        }
    }

    const handleCancelClick = (e: React.MouseEvent) => {
        e.preventDefault();
        const isCancel = window.confirm('本当にお断りしますか？');
        if (isCancel && loginUserData && orderId) {
            const cancel = async () => {
                const result = await listingCancelOrder(loginUserData?._id.toString(), orderId);
                if (result) {
                    window.alert('お断りしました。');
                    router.push('/');
                }
            }
            cancel();
        }
    }

    return (
        <div>
            <div className="grid grid-cols-2 gap-6 bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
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
                    </div>
                </div>
                <div className="relative p-5 flex flex-col justify-between">
                    <div className="mb-5">
                        <p className={"mb-2"}>提案されたアイテム</p>
                        <h2 className="text-3xl font-bold mb-2">{requestItem?.itemName}</h2>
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
                            <button onClick={handleApprovalClick}
                                    className="w-full p-4 bg-text text-bg rounded-[320px] shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                承諾する
                            </button>
                        </Link>
                        <Link href={`/request/${requestItem?._id.toString()}`} className="block w-full">
                            <button onClick={handleCancelClick}
                                    className="w-full p-4 bg-red-400 text-bg rounded-[320px] shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                お断り
                            </button>
                        </Link>

                    </div>
                </div>


            </div>
            <Link href={`/item-info/${listingItem?._id.toString()}`}>
                <div className="grid grid-cols-2 gap-6 bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
                    <div className="col-span-1">
                        <div className="grid grid-cols-4 gap-6 h-[200px]">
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
                        <div className="">
                            <p>出品したアイテム</p>
                            <h2 className="text-xl font-bold mb-2">{listingItem?.itemName}</h2>
                            {/*<p>アイテム名が入ります。</p>*/}
                        </div>
                    </div>


                </div>
            </Link>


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
                        {/*<p className="text-sm text-text">登録日: 2024年1月1日</p>*/}
                    </div>
                </div>
            </div>

            <div className="bg-bg rounded-[20px] shadow-neumorph p-5">
                <h2 className="text-xl mb-4">アイテムの情報</h2>
                <table className="w-full">
                    <tbody>
                    <tr className="border-b border-[#BABECC]">
                        <th className="py-4 text-left w-1/4">カテゴリ</th>
                        <td className="py-4">グッズ</td>
                    </tr>
                    <tr className="border-b border-[#BABECC]">
                        <th className="py-4 text-left">アイテムの状態</th>
                        <td className="py-4">目立った傷や汚れなし</td>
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