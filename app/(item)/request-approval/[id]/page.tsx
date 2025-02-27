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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
                <div className="w-full">
                    <div className="grid grid-cols-1 gap-5">
                        <div className="relative w-full h-[300px] md:h-[500px] rounded-[10px] shadow-neumorph">
                            {requestItem?.itemImage && (
                                <Image
                                    src={requestItem.itemImage}
                                    alt="メイン画像"
                                    layout="fill"
                                    objectFit="cover"
                                    className="rounded-[10px]"
                                />
                            )}
                        </div>
                    </div>
                </div>
                <div className="relative p-5 flex flex-col justify-between">
                    <div className="mb-5">
                        <p className={"mb-2"}>提案されたアイテム</p>
                        <h2 className="text-3xl font-bold">{requestItem?.itemName}</h2>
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
                                    className="w-full p-4 bg-text text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                承認する
                            </button>
                        </Link>
                        <Link href={`/request/${requestItem?._id.toString()}`} className="block w-full">
                            <button onClick={handleCancelClick}
                                    className="w-full p-4 bg-red-400 text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                                お断り
                            </button>
                        </Link>

                    </div>
                </div>


            </div>
            <Link href={`/item-info/${listingItem?._id.toString()}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
                    <div className="w-full">
                        <div className="grid grid-cols-4 gap-5 h-[150px] md:h-[200px]">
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
                            <p>自分が出品したアイテム</p>
                            <h2 className="text-xl font-bold">{listingItem?.itemName}</h2>
                            {/*<p>アイテム名が入ります。</p>*/}
                        </div>
                    </div>


                </div>
            </Link>


            <div className="bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
                <h2 className="text-xl mb-4 font-medium">出品者</h2>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 md:w-16 md:h-16 relative rounded-full shadow-neumorph">
                        <User
                            className="w-6 h-6 md:w-8 md:h-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-text"/>
                    </div>
                    <div>
                        <p className="font-medium mb-1">{listingUser?.username}</p>
                    </div>
                </div>
            </div>

            <div className="bg-bg rounded-[20px] shadow-neumorph p-5">
                <h2 className="text-xl mb-4 font-medium">アイテムの情報</h2>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row border-b border-[#BABECC]">
                        <div className="font-medium w-full md:w-1/4 py-2 md:py-4">カテゴリ</div>
                        <div className="w-full md:w-3/4 py-2 md:py-4">カテゴリ</div>
                    </div>
                    <div className="flex flex-col md:flex-row border-b border-[#BABECC]">
                        <div className="font-medium w-full md:w-1/4 py-2 md:py-4">アイテムの状態</div>
                        <div className="w-full md:w-3/4 py-2 md:py-4">アイテムの状態</div>
                    </div>
                    <div className="flex flex-col md:flex-row">
                        <div className="font-medium w-full md:w-1/4 py-2 md:py-4">アイテムの説明</div>
                        <div className="w-full md:w-3/4 py-2 md:py-4">アイテムの説明</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ItemInfo