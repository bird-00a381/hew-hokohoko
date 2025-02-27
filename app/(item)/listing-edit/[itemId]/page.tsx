"use client"

import {ImagePlus, Trash2} from 'lucide-react'
import React, {useState} from "react";
import Image from "next/image";

export default function Listing() {
    // const router = useRouter();
    const [itemName, setItemName] = useState<string>("");
    const [itemDesc, setItemDesc] = useState<string>("");
    const [itemImage, setItemImage] = useState<string>("");
    // const [itemCategory, setItemCategory] = useState<string>("none");
    // const [itemCondition, setItemCondition] = useState<string>("new");
    const [isWideImage, setIsWideImage] = useState<boolean>(false); // 横長画像かどうかを判定するステート
    const [itemNameError, setitemNameError] = useState<string>("");
    const [itemDescError, setitemDescError] = useState<string>("");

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

    // useEffect(() => {
    //     const token = localStorage.getItem("token")
    //
    //     const listingItems = async () => {
    //         const response = await listingItemSA(token)
    //         console.log(response)
    //     }
    //     listingItems()
    // }, []);

    // const handleListingEdit = async () => {
    // const token = await localStorage.getItem("token")
    // const response = await listingItemEditSA(JSON.parse(token!), itemId, itemName, itemDesc)
    // // window.location.href = ("/listing-edit/678a05a6fd7e81367ea8bde5")
    // // window.location.href = (`/listing-edit/${itemId}`)
    // console.log(response)
    // }

    const handleListingDelete = async () => {
        // const token = await localStorage.getItem("token")
        // const response = await listingItemDeleteSA(JSON.parse(token!), itemId)
        // console.log(response)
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

        // const token = localStorage.getItem("token");
        // const item = await listingItemSA(token, itemName, itemDesc, itemImage, itemCategory, itemCondition);
        // if (item) {
        //     return router.push(`/item-info/${item._id.toString()}`);
        // }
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
                                    alt="選択した商品画像"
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
                                    placeholder="アイテム名を入力してください"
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
                        placeholder="色・重さ・素材などを記載しましょう"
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

                    <div className="text-center">
                        <button
                            onClick={handleListingDelete}
                            type="submit"
                            className="w-full border-0 outline-0 text-base rounded-full p-4 bg-red-400 text-bg font-medium shadow-neumorph transition-all cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                        >
                            削除する
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}