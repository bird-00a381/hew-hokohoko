"use client"

import {ImagePlus, Trash2} from 'lucide-react'
import React, {useEffect, useState} from "react";
import Image from "next/image";
import listingItemEditSA from "@/app/utlis/item/listingItemEditSA";
import listingItemDeleteSA from "@/app/utlis/item/listingItemDeleteSA";
import {useRouter} from "next/navigation";
import detailItemSA from "@/app/utlis/item/detailItemSA";
import BackButton from "@/app/components/BackButton";

export default function ItemEdit({params}: { params: Promise<{ itemId: string | null }> }) {
    const router = useRouter();
    const ItemIdParams = React.use(params);
    const [itemName, setItemName] = useState<string | null>("");
    const [itemDesc, setItemDesc] = useState<string | null>("");
    const [itemImage, setItemImage] = useState<string | null>("");
    const [itemCategory, setItemCategory] = useState<string | null>("none");
    const [itemCondition, setItemCondition] = useState<string | null>("new");
    const [isWideImage, setIsWideImage] = useState<boolean>(false); // 横長画像かどうかを判定するステート
    const [itemNameError, setitemNameError] = useState<string>("");
    const [itemDescError, setitemDescError] = useState<string>("");
    console.log(itemName, itemDesc, itemImage, itemCategory, itemCondition)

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
        console.log(itemName, itemDesc);
    };

    useEffect(() => {
        const token = localStorage.getItem("token")

        console.log(token)
        const fetchItem = async () => {
            const response = await detailItemSA(ItemIdParams.itemId)
            console.log(response)
            if (response !== null && response !== undefined) {
                const responseParse = JSON.parse(response)
                setItemName(responseParse.itemName)
                setItemDesc(responseParse.itemDesc)
                setItemImage(responseParse.itemImage)
                setItemCategory(responseParse.itemCategory)
                setItemCondition(responseParse.itemCondition)
            }
        }
        fetchItem()
    }, [ItemIdParams?.itemId]);


    const handleListingDelete = async () => {
        const isDelete = window.confirm('本当に削除しますか？');
        console.log(isDelete)
        if (isDelete && ItemIdParams.itemId) {
            const cancel = async () => {
                const response = await listingItemDeleteSA(ItemIdParams.itemId)
                console.log(response)
                if (response) {
                    window.alert('出品したアイテムを削除しました');
                    router.push("/")
                }
            }
            cancel();
        }

        const response = await listingItemDeleteSA(ItemIdParams.itemId)
        console.log(response)
    }


    const removeImage = () => {
        setItemImage("");
        setIsWideImage(false); // 画像を削除したときにリセット
    };

    const handleListingEdit = async (e: React.MouseEvent) => {
        e.preventDefault();

        const validateFields = (): boolean => {
            let valid = true;
            if (!itemName) {
                setitemNameError("アイテム名を入力してください");
                valid = false;
            } else {
                setitemNameError("");
            }
            if (!itemDesc) {
                setitemDescError("アイテムの説明をしてください");
                valid = false;
            } else {
                setitemDescError("");
            }
            return valid;
        };
        if (!validateFields()) return;

        const response = await listingItemEditSA(ItemIdParams.itemId, itemName, itemDesc, itemImage, itemCategory, itemCondition);
        console.log(response);
        if (ItemIdParams) {
            window.alert("アイテム情報の変更が完了しました");
            return router.push(`/item-info/${ItemIdParams.itemId}`);
        }
    };

    return (
        <div>

            <div className="p-5 rounded-[20px] shadow-neumorph">
                <h1 className="text-3xl md:text-5xl font-normal mb-[30px] text-center">
                    出品アイテム情報変更
                </h1>
                <h1 className="text-[1.1rem] text-center">交換アイテムの画像</h1>
                <div className="flex gap-2 p-[10px_0] justify-center items-center">
                    <div
                        className={`relative flex-1 mx-auto bg-bg shadow-input rounded-[20px] flex justify-center items-center overflow-hidden transition-all ${
                            itemImage
                                ? isWideImage
                                    ? "max-w-[600px] h-auto"
                                    : "max-w-[300px] h-auto"
                                : "w-full max-w-[250px] aspect-square"
                        }`}
                    >
                        {itemImage ? (
                            <div className="relative w-full h-auto flex justify-center items-center">
                                <Image
                                    className="rounded-[20px] w-full h-auto object-contain"
                                    src={itemImage || "/placeholder.svg"}
                                    width={600}
                                    height={400}
                                    alt="選択したアイテム画像"
                                    onLoad={(e) => {
                                        const img = e.target as HTMLImageElement
                                        setIsWideImage(img.naturalWidth > img.naturalHeight)
                                    }}
                                />
                                <button
                                    onClick={removeImage}
                                    className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition"
                                >
                                    <Trash2 size={20}/>
                                </button>
                            </div>
                        ) : (
                            <label className="w-full h-full flex justify-center items-center cursor-pointer">
                                <ImagePlus className="w-[70px] h-[70px] text-text"/>
                                <input
                                    type="file"
                                    onChange={productImageFile}
                                    multiple
                                    accept="image/*"
                                    className="absolute w-full h-full opacity-0"
                                />
                            </label>
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-5 p-5 rounded-[20px] shadow-neumorph">
                <form className="max-w-[600px] mx-auto">
                    <div className="space-y-6">
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                            <label className="text-[1.1rem] font-medium md:w-[180px] shrink-0">
                                アイテム名 <span className="text-red-500 text-[0.9rem]">※必須</span>
                            </label>
                            <div className="flex-1">
                                <input
                                    onChange={(e) => setItemName(e.target.value)}
                                    type="text"
                                    placeholder={itemName !== null ? itemName : "アイテム名を入力してください"}
                                    required
                                    className="w-full text-[1.1rem] p-[10px] text-text bg-bg shadow-input focus:shadow-input-focus border-none outline-none rounded-[20px] transition-all"
                                />
                                {itemNameError && <span className="text-red-500 text-sm">{itemNameError}</span>}
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                            <label className="text-[1.1rem] font-medium md:w-[180px] shrink-0">カテゴリ</label>
                            <div className="flex-1">
                                <select
                                    onChange={(e) => setItemCategory(e.target.value)}
                                    className="w-full text-[1.1rem] p-[10px] text-text bg-bg shadow-neumorph border-none outline-none rounded-full transition-all"
                                >
                                    <option value="none">指定なし</option>
                                    <option value="capsule_toy">カプセルトイ</option>
                                    <option value="goods">グッズ</option>
                                    <option value="toy">おもちゃ・フィギュア</option>
                                    <option value="book">本・マンガ</option>
                                    <option value="clothing">衣類</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                            <label className="text-[1.1rem] font-medium md:w-[180px] shrink-0">アイテムの状態</label>
                            <div className="flex-1">
                                <select
                                    onChange={(e) => setItemCondition(e.target.value)}
                                    className="w-full text-[1.1rem] p-[10px] text-text bg-bg shadow-neumorph border-none outline-none rounded-full transition-all"
                                >
                                    <option value="new">新品・未使用</option>
                                    <option value="like_new">目立った傷や汚れなし</option>
                                    <option value="good">傷や汚れあり</option>
                                    <option value="poor">全体的に状態が悪い</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4">
                            <label className="text-[1.1rem] font-medium md:w-[180px] shrink-0">アイテム説明</label>
                            <div className="flex-1">
                    <textarea
                        onChange={(e) => setItemDesc(e.target.value)}
                        cols={70}
                        rows={6}
                        maxLength={1000}
                        placeholder={itemDesc !== null ? itemDesc : "アイテム説明を入力してください"}
                        className="w-full text-[1.1rem] p-[10px] text-text bg-bg shadow-input focus:shadow-input-focus border-none outline-none rounded-[20px] transition-all resize-none"
                    />
                                {itemDescError && <span className="text-red-500 text-sm">{itemDescError}</span>}
                            </div>
                        </div>
                    </div>
                    <div className="text-center mt-8">
                        <button
                            onClick={handleListingEdit}
                            type="submit"
                            className="w-full border-0 outline-0 text-base rounded-full p-4 mb-5 bg-text text-bg font-medium shadow-neumorph transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                        >
                            変更する
                        </button>
                    </div>

                </form>
                <div className="text-center">
                    <button
                        onClick={handleListingDelete}
                        type="submit"
                        className="w-full max-w-[600px] border-0 outline-0 text-base rounded-full p-4 bg-red-400 text-bg font-medium shadow-neumorph transition-all cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        削除する
                    </button>
                </div>
            </div>
            <BackButton/>
        </div>
    );
}