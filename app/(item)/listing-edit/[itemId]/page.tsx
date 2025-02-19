"use client"

import {Camera, Trash2} from 'lucide-react'
import React, {useState} from "react";
import listingItemEditSA from "@/app/utlis/item/listingItemEditSA";
import listingItemDeleteSA from "@/app/utlis/item/listingItemDeleteSA";
import Image from "next/image";

export default function Listing() {

    const [itemName, setItemName] = useState<string>("")
    const [itemDesc, setItemDesc] = useState<string>("")
    const [itemImage, setItemImage] = useState<string>("");

    const productImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const file = files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setItemImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    // const itemId = "678a05a6fd7e81367ea8bde5"
    // 消さないで
    // const query = new URLSearchParams(window.location.search);
    // const itemId = query.get('item_id');
    // console.log(itemId)


    // useEffect(() => {
    //     const token = localStorage.getItem("token")
    //
    //     const listingItems = async () => {
    //         const response = await listingItemSA(token)
    //         console.log(response)
    //     }
    //     listingItems()
    // }, []);

    const handleListingEdit = async () => {
        // const token = await localStorage.getItem("token")
        // const response = await listingItemEditSA(JSON.parse(token!), itemId, itemName, itemDesc)
        // // window.location.href = ("/listing-edit/678a05a6fd7e81367ea8bde5")
        // // window.location.href = (`/listing-edit/${itemId}`)
        // console.log(response)
    }

    const handleListingDelete = async () => {
        // const token = await localStorage.getItem("token")
        // const response = await listingItemDeleteSA(JSON.parse(token!), itemId)
        // console.log(response)
    }

    const removeImage = () => {
        setItemImage("");
    };


    return (
        <div>

            <div className="p-5 rounded-[20px] shadow-neumorph">
                <h1 className="text-4xl font-normal mb-[30px] text-center">
                    出品アイテム情報変更
                </h1>
                <h1 className="text-[1.1rem] text-center">交換アイテムの画像</h1>
                <div className="flex gap-2 p-[10px_0] justify-center items-center">
                    <div
                        className="relative flex-1 aspect-square max-w-[220px] max-h-[220px] mx-auto bg-bg shadow-input rounded-[20px]">
                        {itemImage ? (
                            <div className="relative">
                                <Image className="rounded-[20px]" src={itemImage} width={220} height={220}
                                       alt="選択した商品画像"/>
                                <button
                                    onClick={removeImage}
                                    className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition"
                                >
                                    <Trash2 size={20}/>
                                </button>
                            </div>
                        ) : (
                            <label>
                                <Camera className="w-[30%] h-[30%] text-text absolute inset-0 m-auto"/>
                                <input type="file" onChange={productImageFile} multiple accept="image/*"
                                       className="w-full h-full cursor-pointer opacity-0"/>
                            </label>
                        )}
                    </div>

                </div>
            </div>

            <div className="mt-5 p-5 rounded-[20px] shadow-neumorph">
                <form>
                    <table className="w-full max-w-[600px] mx-auto border-separate border-spacing-[5px]">
                        <tbody>
                        <tr>
                            <th className="w-[100px] text-left text-[1.1rem]">
                                アイテム名 <span className="text-[#ff311a] text-[0.9rem]">※必須</span>
                            </th>
                            <td className="w-[300px] mb-[10px] leading-[1.6rem] p-[10px_0]">
                                <input
                                    onChange={(e) => setItemName(e.target.value)}
                                    type="text"
                                    required
                                    className="w-full font-['Zen_Maru_Gothic'] text-[1.1rem] p-[10px_10px_8px_15px] text-[#383b47] bg-bg shadow-input focus:shadow-input-focus border-none outline-none rounded-[20px] transition-all duration-200 ease-in-out box-border"
                                />
                            </td>
                        </tr>
                        <tr>
                            <th className="w-[100px] text-left text-[1.1rem]">カテゴリ</th>
                            <td className="w-[300px] mb-[10px] leading-[1.6rem] p-[10px_0]">
                                <select
                                    className="w-full font-['Zen_Maru_Gothic'] text-[1.1rem] p-[10px_10px_8px_15px] text-[#383b47] bg-bg shadow-neumorph border-none outline-none rounded-[20px] transition-all duration-200 ease-in-out box-border">
                                    <option value="none">指定なし</option>
                                    <option value="capsule_toy">カプセルトイ</option>
                                    <option value="goods">グッズ</option>
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <th className="w-[100px] text-left text-[1.1rem]">アイテムの状態</th>
                            <td className="w-[300px] mb-[10px] leading-[1.6rem] p-[10px_0]">
                                <select
                                    className="w-full font-['Zen_Maru_Gothic'] text-[1.1rem] p-[10px_10px_8px_15px] text-[#383b47] bg-bg shadow-neumorph border-none outline-none rounded-[20px] transition-all duration-200 ease-in-out box-border">
                                    <option value="">新品・未使用</option>
                                    <option value="">目立った傷や汚れなし</option>
                                    <option value="">傷や汚れあり</option>
                                    <option value="">全体的に状態が悪い</option>
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <th className="w-[100px] text-left text-[1.1rem] align-top relative top-4">アイテム説明</th>
                            <td className="w-[300px] mb-[10px] leading-[1.6rem] p-[10px_0]">
                    <textarea
                        onChange={(e) => setItemDesc(e.target.value)}
                        cols={70}
                        rows={6}
                        maxLength={1000}
                        placeholder="色・重さ・素材などを記載しましょう"
                        className="w-full font-['Zen_Maru_Gothic'] text-[1.1rem] p-[10px_10px_8px_15px] text-[#383b47] bg-bg shadow-input focus:shadow-input-focus border-none outline-none rounded-[20px] transition-all duration-200 ease-in-out box-border resize-none"
                    />
                            </td>
                        </tr>
                        </tbody>
                    </table>
                    <div className="text-center">
                        <button
                            onClick={handleListingEdit}
                            type="submit"
                            className="w-[400px] border-0 outline-0 text-base rounded-[320px] p-4 mb-5 bg-text text-bg font-semibold shadow-neumorph transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                        >
                            変更する
                        </button>
                    </div>

                </form>
                <div className="text-center">
                    <button
                        onClick={handleListingDelete}
                        type="submit"
                        className="w-[400px] border-0 outline-0 text-base rounded-[320px] p-4 bg-red-400 text-bg font-semibold shadow-neumorph transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        削除する
                    </button>
                </div>
            </div>
        </div>
    )
}