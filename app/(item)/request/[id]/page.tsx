"use client"
import {ImagePlus, Trash2} from 'lucide-react'
import React, {useEffect, useState} from 'react';
import Image from "next/image"
import requestItemSA from "@/app/utlis/item/requestItem";
import {useRouter} from "next/navigation";
import createOrder from "@/app/utlis/order/createOrder";
import fetchItemById from "@/app/utlis/item/fetchItemById";
import BackButton from "@/app/components/BackButton";

export default function Request({params}: { params: Promise<{ id: string | null }> }) {
    const unwrappedParams = React.use(params);
    const listingItemId = unwrappedParams.id ? unwrappedParams.id.toString() : null;
    const router = useRouter();
    const [itemName, setItemName] = useState<string>("");
    const [itemDesc, setItemDesc] = useState<string>("");
    const [itemImage, setItemImage] = useState<string>("");
    const [isWideImage, setIsWideImage] = useState<boolean>(false); // 横長画像かどうかを判定するステート
    const [itemNameError, setitemNameError] = useState<string>("");
    const [itemDescError, setitemDescError] = useState<string>("");
    const [itemImageError, setItemImageError] = useState<string>("");
    const [itemCategory, setItemCategory] = useState<string>("none");
    const [itemCondition, setItemCondition] = useState<string>("new");

    const productImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const file = files[0];
            const render = new FileReader();
            render.onloadend = () => {
                setItemImage(render.result as string);
                setItemImageError("");
            }
            render.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setItemImage("");
        setIsWideImage(false); // 画像を削除したときにリセット
        setItemImageError("画像を添付してください");
    };

    // 交換申請ボタンが押されたときのリクエスト処理
    const handleRequest = async (e: React.FormEvent) => {
        e.preventDefault();
        //入力チェック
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
            if (!itemImage) {
                setItemImageError("画像を添付してください");
                valid = false;
            } else {
                setItemImageError("");
            }
            return valid;
        };
        if (!validateFields()) return;
        const token = localStorage.getItem("token");
        if (token && listingItemId) {
            const requestItem = await requestItemSA(token, itemName, itemDesc, itemImage, itemCategory, itemCondition);
            if (requestItem) {
                const requestOrder = await createOrder(token, listingItemId, requestItem._id.toString());
                if (requestOrder) {
                    window.alert("交換申請が完了しました");
                    return router.push(`/requested-approval/${requestOrder._id.toString()}`);
                }
            }
        }
    }

    useEffect(() => {
        const existListingItem = async () => {
            if (listingItemId === null) {
                return router.push('/');
            }
            const item = await fetchItemById(listingItemId, 'listing');
            if (item === null) {
                return router.push('/');
            }
        }
        existListingItem();
    }, [listingItemId, router]);

    return (
        <div>
            <div className="p-5 rounded-[20px] shadow-neumorph">
                <h1 className="text-3xl md:text-5xl font-normal mb-[30px] text-center">
                    アイテム交換申請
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
                                <button onClick={removeImage}
                                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition">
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
                {itemImageError && (
                    <p className="text-red-500 text-sm text-center">{itemImageError}</p>
                )}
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
                                    className="w-full text-[1.1rem] p-[10px] text-text bg-bg shadow-neumorph border-none outline-none rounded-full transition-all">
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
                                    className="w-full text-[1.1rem] p-[10px] text-text bg-bg shadow-neumorph border-none outline-none rounded-full transition-all">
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
                            onClick={handleRequest}
                            type="submit"
                            className="w-full border-0 outline-0 text-base rounded-full p-4 bg-text text-bg font-medium shadow-neumorph transition-all cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                        >
                            この内容で交換を申請する
                        </button>
                    </div>
                </form>
            </div>
            <BackButton/>
        </div>
    );
}