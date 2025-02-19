'use client'

// import Link from 'next/link'
import Image from 'next/image'
import {PlusCircle, LogOut, Edit, User, LogIn, ArrowLeft} from 'lucide-react'
import {useEffect, useState} from "react";
import fetchUser from "@/app/utlis/user/fetchUser";
import fetchListedItems from "@/app/utlis/item/fetchListedItems";
import {ItemType} from "@/app/models/Item";
import {UserType} from "@/app/models/User";
import Link from "next/link";
import fetchOrderByUser from "@/app/utlis/order/fetchOrdersByUser";
import fetchItemsByIds from "@/app/utlis/item/fetchItemsByIds";
import fetchOrdersByRequestUser from "@/app/utlis/order/fetchOrdersByRequestUser";
import {OrderType} from "@/app/models/Order";

export default function MyPage() {
    const [loginUserData, setLoginUserData] = useState<UserType | null>(null);
    const [listedItems, setListedItems] = useState<ItemType[]>([]);
    const [requestData, setRequestData] = useState<{
        listingItem: ItemType,
        requestItem: ItemType,
        orderId: string
    }[]>([]);
    const [requestedData, setRequestedData] = useState<{
        listingItem: ItemType,
        requestItem: ItemType,
        orderId: string
    }[]>([]);

    // 注文から商品データを取得する関数
    const mapRequestData = async (orders: OrderType[]) => {
        const itemIds = Array.from(new Set(orders.flatMap(order => [order.listingItemId, order.requestItemId])));
        const itemsMap = await fetchItemsByIds(itemIds);
        if (itemsMap === null) return null;
        return orders.map(order => {
            const listingItem = itemsMap.find(item => item._id.toString() === order.listingItemId);
            const requestItem = itemsMap.find(item => item._id.toString() === order.requestItemId);

            if (!listingItem || !requestItem) return null;
            return {listingItem, requestItem, orderId: order._id.toString()};
        }).filter(req => req !== null);
    }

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

            const fetchData = async () => {
                // それぞれの非同期関数をPromise.allで並列処理
                const [listedItemsResponse, requestDataResponse, requestedDataResponse] = await Promise.all([
                    fetchListedItems(token),  // ユーザーの出品アイテム取得
                    fetchOrderByUser(token),  // ユーザーへの交換リクエスト取得
                    fetchOrdersByRequestUser(token), // ユーザーが行ったリクエスト取得
                ]);

                // レスポンスを処理する
                if (listedItemsResponse !== null) {
                    setListedItems(listedItemsResponse);
                }

                if (requestDataResponse !== null) {
                    const data = await mapRequestData(requestDataResponse);
                    if (data !== null) setRequestData(data);
                }

                if (requestedDataResponse !== null) {
                    const data = await mapRequestData(requestedDataResponse);
                    if (data !== null) setRequestedData(data);
                }
            };
            fetchData();

        }
    }, []);

    const handleLogout = () => {
        // ログアウト処理
        localStorage.removeItem('token');
        // トップページにリダイレクト
        window.location.href = '/';
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-background rounded-3xl shadow-neumorph p-8 mb-8">
                <div className="flex flex-col items-center md:flex-row md:items-start md:space-x-8">
                    <div
                        className="w-40 h-40 rounded-full overflow-hidden shadow-neumorph mb-4 md:mb-0 flex items-center justify-center">
                        <User size={80}/>
                        {/*<Image*/}
                        {/*    src="/images/user_01.jpg"*/}
                        {/*    alt="ユーザーアイコン"*/}
                        {/*    width={160}*/}
                        {/*    height={160}*/}
                        {/*    className="object-cover"*/}
                        {/*/>*/}
                    </div>
                    <div className="text-center md:text-left flex-grow">
                        <h1 className="text-3xl font-bold text-text mb-4">{loginUserData !== null ? loginUserData?.username :
                            <p>ログインしていません</p>}</h1>
                        <div className="flex flex-wrap md:justify-start gap-4">
                            {loginUserData ? (
                                <>
                                    <Link href={"/profile-edit"}>
                                        <button className="flex items-center space-x-2">
                                            <Edit size={20}/>
                                            <span>プロフィール編集</span>
                                        </button>
                                    </Link>
                                    <Link href={"/listing"}>
                                        <button className="flex items-center space-x-2">
                                            <PlusCircle size={20}/>
                                            <span>出品する</span>
                                        </button>
                                    </Link>
                                    <button onClick={handleLogout} className="flex items-center space-x-2">
                                        <LogOut size={20}/>
                                        <span>ログアウト</span>
                                    </button>
                                </>
                            ) : (
                                <Link href={"/login"}>
                                    <button className="flex items-center space-x-2">
                                        <LogIn size={20}/>
                                        <span>ログイン</span>
                                    </button>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {loginUserData && (
                <>
                    <div className="mb-10">
                        <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">出品したアイテム</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {listedItems.map((item, index) => (
                                <Link href={`/item-info/${item._id.toString()}`} className="block"
                                      key={`listing_${item._id.toString()}`}>
                                    <div key={index}
                                         className="bg-bg p-4 rounded-[20px] shadow-neumorph transition-all duration-200 ease-in-out hover:shadow-btn-hover active:shadow-btn-active active:opacity-85">

                                        <div className="aspect-square rounded-xl overflow-hidden mb-2">
                                            <Image
                                                src={item?.itemImage ? item?.itemImage : "/images/item_01.jpg"}
                                                alt={item.itemName}
                                                width={150}
                                                height={150}
                                                className="object-cover w-full h-full"
                                            />
                                        </div>
                                        <p className="mt-[3px] p-[5px] break-words max-w-md truncate">{item.itemName}</p>
                                        {/*<button*/}
                                        {/*    className="w-full flex items-center justify-center px-3 py-1 bg-background text-text text-xs rounded-full shadow-neumorph hover:shadow-input focus:shadow-input-focus transition-all duration-300">*/}
                                        {/*    <Zap className="mr-1" size={12}/>*/}
                                        {/*    ブースト*/}
                                        {/*</button>*/}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/*受けた交換リクエスト*/}
                    <div className="mb-10">
                        <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">
                            交換リクエスト
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {requestData.map((request, index) => {
                                const listingItem = request.listingItem // 自分が出品したアイテム
                                const requestItem = request.requestItem // 提案されたアイテム
                                const orderId = request.orderId
                                return (
                                    <Link href={`/request-approval/${orderId}`} className="block"
                                          key={`${orderId}_${index}`}>
                                        <div
                                            className="bg-bg p-4 rounded-[20px] shadow-neumorph transition-all duration-200 ease-in-out hover:shadow-btn-hover active:shadow-btn-active active:opacity-85">
                                            <div className="flex items-center justify-between">
                                                <div className="w-[45%]">
                                                    <div
                                                        className="aspect-square rounded-xl overflow-hidden mb-2 relative">
                                                        <Image
                                                            src={listingItem?.itemImage ? listingItem?.itemImage : "/images/item_01.jpg"}
                                                            alt={listingItem.itemName}
                                                            width={150}
                                                            height={150}
                                                            className="object-cover w-full h-full"
                                                        />
                                                    </div>
                                                    <p className="mt-[3px] px-[5px] font-bold">出品したアイテム</p>
                                                    <p className="mt-[3px] p-[5px] break-words max-w-md truncate">{listingItem.itemName}</p>
                                                </div>
                                                <div
                                                    className="flex items-center justify-center w-[10%] self-start mt-[20%]">
                                                    <ArrowLeft className="text-text" size={24}/>
                                                </div>
                                                <div className="w-[45%]">
                                                    <div
                                                        className="aspect-square rounded-xl overflow-hidden mb-2 relative">
                                                        <Image
                                                            src={requestItem?.itemImage ? requestItem?.itemImage : "/images/item_01.jpg"}
                                                            alt={requestItem.itemName}
                                                            width={150}
                                                            height={150}
                                                            className="object-cover w-full h-full"
                                                        />
                                                    </div>
                                                    <p className="mt-[3px] px-[5px] font-bold">提案されたアイテム</p>
                                                    <p className="mt-[3px] p-[5px] break-words max-w-md truncate">{requestItem.itemName}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>

                    {/*送った交換リクエスト*/}
                    <div className="mb-10">
                        <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">
                            交換申請リクエスト
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {requestedData.map((request, index) => {
                                const listingItem = request.listingItem // 自分が出品したアイテム
                                const requestItem = request.requestItem // 提案されたアイテム
                                const orderId = request.orderId
                                return (
                                    <Link href={`/request-approval/${orderId}`} className="block"
                                          key={`${orderId}_${index}`}>
                                        <div
                                            className="bg-bg p-4 rounded-[20px] shadow-neumorph transition-all duration-200 ease-in-out hover:shadow-btn-hover active:shadow-btn-active active:opacity-85">
                                            <div className="flex items-center justify-between">
                                                <div className="w-[45%]">
                                                    <div
                                                        className="aspect-square rounded-xl overflow-hidden mb-2 relative">
                                                        <Image
                                                            src={listingItem?.itemImage ? listingItem?.itemImage : "/images/item_01.jpg"}
                                                            alt={listingItem.itemName}
                                                            width={150}
                                                            height={150}
                                                            className="object-cover w-full h-full"
                                                        />
                                                    </div>
                                                    <p className="mt-[3px] px-[5px] font-bold">出品されたアイテム</p>
                                                    <p className="mt-[3px] p-[5px] break-words max-w-md truncate">{listingItem.itemName}</p>
                                                </div>
                                                <div
                                                    className="flex items-center justify-center w-[10%] self-start mt-[20%]">
                                                    <ArrowLeft className="text-text" size={24}/>
                                                </div>
                                                <div className="w-[45%]">
                                                    <div
                                                        className="aspect-square rounded-xl overflow-hidden mb-2 relative">
                                                        <Image
                                                            src={requestItem?.itemImage ? requestItem?.itemImage : "/images/item_01.jpg"}
                                                            alt={requestItem.itemName}
                                                            width={150}
                                                            height={150}
                                                            className="object-cover w-full h-full"
                                                        />
                                                    </div>
                                                    <p className="mt-[3px] px-[5px] font-bold">提案したアイテム</p>
                                                    <p className="mt-[3px] p-[5px] break-words max-w-md truncate">{requestItem.itemName}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                    {/*<div className="mb-10">*/}
                    {/*    <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">いいねしたアイテム</h2>*/}
                    {/*    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">*/}
                    {/*        {listedItems.map((item, index) => (*/}
                    {/*            <Link href={`/item-info/${item._id.toString()}`} className="block"*/}
                    {/*                  key={`like_${item._id.toString()}`}>*/}
                    {/*                <div key={index}*/}
                    {/*                     className="bg-bg p-4 rounded-[20px] shadow-neumorph transition-all duration-200 ease-in-out hover:shadow-btn-hover active:shadow-btn-active active:opacity-85">*/}

                    {/*                    <div className="aspect-square rounded-xl overflow-hidden mb-2">*/}
                    {/*                        <Image*/}
                    {/*                            src={item?.itemImage ? item?.itemImage : "/images/item_01.jpg"}*/}
                    {/*                            alt={item.itemName}*/}
                    {/*                            width={150}*/}
                    {/*                            height={150}*/}
                    {/*                            className="object-cover w-full h-full"*/}
                    {/*                        />*/}
                    {/*                    </div>*/}
                    {/*                    <p className="mt-[3px] p-[5px] break-words max-w-md truncate">{item.itemName}</p>*/}
                    {/*                    /!*<button*!/*/}
                    {/*                    /!*    className="w-full flex items-center justify-center px-3 py-1 bg-background text-text text-xs rounded-full shadow-neumorph hover:shadow-input focus:shadow-input-focus transition-all duration-300">*!/*/}
                    {/*                    /!*    <Zap className="mr-1" size={12}/>*!/*/}
                    {/*                    /!*    ブースト*!/*/}
                    {/*                    /!*</button>*!/*/}
                    {/*                </div>*/}
                    {/*            </Link>*/}
                    {/*        ))}*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                    {/*<div>*/}
                    {/*    <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">欲しいアイテム</h2>*/}
                    {/*    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">*/}
                    {/*        {wishlistItems.map((item, index) => (*/}
                    {/*            <div key={index} className="bg-background rounded-2xl shadow-neumorph p-4">*/}
                    {/*                <div className="aspect-square rounded-xl overflow-hidden mb-2">*/}
                    {/*                    <Image*/}
                    {/*                        src={item.image}*/}
                    {/*                        alt={item.name}*/}
                    {/*                        width={150}*/}
                    {/*                        height={150}*/}
                    {/*                        className="object-cover w-full h-full"*/}
                    {/*                    />*/}
                    {/*                </div>*/}
                    {/*                <p className="text-sm font-medium text-text text-center">{item.name}</p>*/}
                    {/*            </div>*/}
                    {/*        ))}*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                </>
            )}

        </div>
    )
}