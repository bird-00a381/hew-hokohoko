"use client"

import { ImagePlus, Trash2 } from "lucide-react"
import type React from "react"
import { useState } from "react"
import Image from "next/image"
import listingItemSA from "@/app/utlis/item/listingItem"
import { useRouter } from "next/navigation"

export default function Listing() {
    const router = useRouter()
    const [itemName, setItemName] = useState<string>("")
    const [itemDesc, setItemDesc] = useState<string>("")
    const [itemImage, setItemImage] = useState<string>("")
    const [itemCategory, setItemCategory] = useState<string>("none")
    const [itemCondition, setItemCondition] = useState<string>("new")
    const [isWideImage, setIsWideImage] = useState<boolean>(false)
    const [itemNameError, setitemNameError] = useState<string>("")
    const [itemDescError, setitemDescError] = useState<string>("")

    const productImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (files && files.length > 0) {
            const file = files[0]
            const reader = new FileReader()
            reader.onloadend = () => {
                setItemImage(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const removeImage = () => {
        setItemImage("")
        setIsWideImage(false)
    }

    const handleListing = async (e: React.MouseEvent) => {
        e.preventDefault()
        const validateFields = (): boolean => {
            let valid = true
            if (!itemName) {
                setitemNameError("アイテム名を入力してください")
                valid = false
            } else {
                setitemNameError("")
            }
            if (!itemDesc) {
                setitemDescError("アイテムの説明をしてください")
                valid = false
            } else {
                setitemDescError("")
            }
            return valid
        }
        if (!validateFields()) return

        const token = localStorage.getItem("token")
        const item = await listingItemSA(token, itemName, itemDesc, itemImage, itemCategory, itemCondition)
        if (item) {
            return router.push(`/item-info/${item._id.toString()}`)
        }
    }

    return (
        <div className="max-w-[800px] mx-auto px-4 py-8">
            <div className="p-5 rounded-[20px] shadow-neumorph">
                <h1 className="text-3xl md:text-4xl font-normal mb-6 text-center">アイテム出品</h1>
                <h2 className="text-lg md:text-xl text-center mb-4">交換アイテムの画像</h2>
                <div className="flex justify-center items-center p-4">
                    <div
                        className={`
                        relative mx-auto bg-bg shadow-input rounded-[20px] 
                        flex justify-center items-center overflow-hidden
                        ${itemImage ? "w-full max-w-[600px]" : "w-full max-w-[250px] aspect-square"}
                    `}
                    >
                        {itemImage ? (
                            <div className="relative w-full">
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
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ) : (
                            <label className="w-full h-full flex justify-center items-center cursor-pointer p-8">
                                <ImagePlus className="w-[50px] h-[50px] md:w-[70px] md:h-[70px] text-text" />
                                <input
                                    type="file"
                                    onChange={productImageFile}
                                    accept="image/*"
                                    className="absolute w-full h-full opacity-0 cursor-pointer"
                                />
                            </label>
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-5 p-5 rounded-[20px] shadow-neumorph">
                <form className="space-y-6">
                    <div>
                        <label className="block mb-2 text-[1.1rem]">
                            アイテム名 <span className="text-red-500 text-[0.9rem]">※必須</span>
                        </label>
                        <input
                            onChange={(e) => setItemName(e.target.value)}
                            type="text"
                            placeholder="アイテム名を入力してください"
                            required
                            className="w-full text-base md:text-[1.1rem] p-4 text-text bg-bg shadow-input focus:shadow-input-focus border-none outline-none rounded-[20px] transition-all"
                        />
                        {itemNameError && <span className="text-red-500 text-sm block mt-1">{itemNameError}</span>}
                    </div>

                    <div>
                        <label className="block mb-2 text-[1.1rem]">カテゴリ</label>
                        <select
                            onChange={(e) => setItemCategory(e.target.value)}
                            className="w-full text-base md:text-[1.1rem] p-4 text-text bg-bg shadow-neumorph border-none outline-none rounded-full transition-all"
                        >
                            <option value="none">指定なし</option>
                            <option value="capsule_toy">カプセルトイ</option>
                            <option value="goods">グッズ</option>
                            <option value="toy">おもちゃ・フィギュア</option>
                            <option value="book">本・マンガ</option>
                            <option value="clothing">衣類</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 text-[1.1rem]">アイテムの状態</label>
                        <select
                            onChange={(e) => setItemCondition(e.target.value)}
                            className="w-full text-base md:text-[1.1rem] p-4 text-text bg-bg shadow-neumorph border-none outline-none rounded-full transition-all"
                        >
                            <option value="new">新品・未使用</option>
                            <option value="like_new">目立った傷や汚れなし</option>
                            <option value="good">傷や汚れあり</option>
                            <option value="poor">全体的に状態が悪い</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 text-[1.1rem]">アイテム説明</label>
                        <textarea
                            onChange={(e) => setItemDesc(e.target.value)}
                            rows={6}
                            maxLength={1000}
                            placeholder="色・重さ・素材などを記載しましょう"
                            className="w-full text-base md:text-[1.1rem] p-4 text-text bg-bg shadow-input focus:shadow-input-focus border-none outline-none rounded-[20px] transition-all resize-none"
                        />
                        {itemDescError && <span className="text-red-500 text-sm block mt-1">{itemDescError}</span>}
                    </div>

                    <div className="text-center pt-4">
                        <button
                            onClick={handleListing}
                            type="submit"
                            className="w-full max-w-[400px] border-0 outline-0 text-base rounded-full p-4 bg-text text-bg font-semibold shadow-neumorph transition-all cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                        >
                            出品する
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

