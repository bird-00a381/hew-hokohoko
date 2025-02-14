// search
'use client'

import {useEffect, useState} from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {ChevronDown, ChevronUp} from 'lucide-react'
import {ItemType} from "@/app/models/Item";
import fetchItems from "@/app/utlis/item/fetchItems";

export default function Search() {
    const [selectedCategory, setSelectedCategory] = useState('')
    const [selectedCondition, setSelectedCondition] = useState('')
    const [sortBy, setSortBy] = useState('newest')
    const [currentPage, setCurrentPage] = useState(1)
    const [isCategoryOpen, setIsCategoryOpen] = useState(false)
    const [isConditionOpen, setIsConditionOpen] = useState(false)

    const totalItems = 50
    const itemsPerPage = 12
    const totalPages = Math.ceil(totalItems / itemsPerPage)

    const [itemsList, setItemsList] = useState<ItemType[] | undefined>()
    console.log(itemsList)

    useEffect(() => {
        const getItem = async () => {
            const response = await fetchItems()
            console.log(response)
            const responseParse = response ? JSON.parse(response) : []
            setItemsList(responseParse)
        }
        getItem();
    }, []);

    const generatePageNumbers = () => {
        const pages = []
        for (let i = 1; i <= totalPages; i++) {
            pages.push(i)
        }
        return pages
    }

    return (
        <div className="flex flex-1 max-w-[1200px] mx-auto">
            {/* サイドバー */}
            <aside
                className="w-[250px] bg-bg p-6 rounded-[20px] shadow-neumorph h-fit">
                <nav className="space-y-4">
                    <div>
                        <button
                            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                            className="w-full py-3 px-4 rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active flex justify-between items-center text-[1.05rem] font-bold"
                        >
                            カテゴリから探す
                            {isCategoryOpen ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
                        </button>
                        {isCategoryOpen && (
                            <div className="mt-3 space-y-2 pl-2">
                                {['カプセルトイ', 'グッズ', '衣類', '本・マンガ', 'おもちゃ・フィギュア'].map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => setSelectedCategory(category === selectedCategory ? '' : category)}
                                        className={`w-full py-2 px-3 rounded-full text-left transition-all duration-200 ${
                                            selectedCategory === category
                                                ? 'bg-bg shadow-input focus:shadow-input-focus text-text'
                                                : 'hover:shadow-[inset_1px_1px_2px_#BABECC,_inset_-2px_-2px_5px_#FFFFFF]'
                                        }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div>
                        <button
                            onClick={() => setIsConditionOpen(!isConditionOpen)}
                            className="w-full py-3 px-4 rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active flex justify-between items-center text-[1.05rem] font-bold"
                        >
                            アイテムの状態
                            {isConditionOpen ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
                        </button>
                        {isConditionOpen && (
                            <div className="mt-3 space-y-2 pl-2">
                                {[
                                    '新品・未使用',
                                    '目立った傷や汚れなし',
                                    '傷や汚れあり',
                                    '全体的に状態が悪い'
                                ].map((condition) => (
                                    <button
                                        key={condition}
                                        onClick={() => setSelectedCondition(condition === selectedCondition ? '' : condition)}
                                        className={`w-full py-2 px-3 rounded-full text-left transition-all duration-200 ${
                                            selectedCondition === condition
                                                ? 'bg-bg shadow-input focus:shadow-input-focus text-text'
                                                : 'hover:shadow-[inset_1px_1px_2px_#BABECC,_inset_-2px_-2px_5px_#FFFFFF]'
                                        }`}
                                    >
                                        {condition}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <button
                        className="w-full p-4 mt-6 bg-text text-bg rounded-[320px] shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active">
                        この条件で絞り込む
                    </button>
                </nav>
            </aside>

            {/* メインコンテンツ - 変更なし */}
            <main className="flex-1 pl-8">
                <div className="flex justify-between items-center mb-5">
                    <h1 className="p-4 shadow-neumorph rounded-full">検索結果</h1>
                    <div className="relative">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="appearance-none p-4 rounded-full bg-bg text-text pr-8 shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active"
                        >
                            <option value="newest">新しい順</option>
                            <option value="oldest">古い順</option>
                            <option value="likes">いいね！の多い順</option>
                            <option value="comments">コメントの多い順</option>
                        </select>
                        <ChevronDown
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none text-text"/>
                    </div>
                </div>

                <div className="grid grid-cols-4 gap-6">
                    {itemsList?.map((itemContent) => (
                        <Link href={`/item-info/${itemContent._id.toString()}`} className="block" key={itemContent._id.toString()}>
                            <div
                                className="bg-bg p-4 rounded-[20px] shadow-neumorph transition-all duration-200 ease-in-out hover:shadow-btn-hover active:shadow-btn-active active:opacity-85">
                                <div className="relative h-[150px] rounded-[4px]">
                                    <Image src={itemContent?.itemImage ? itemContent.itemImage : '/images/item_01.jpg'} alt="Product" layout="fill" objectFit="cover"
                                           className="rounded-[4px]"/>
                                </div>
                                <p className="mt-[3px] p-[5px] break-words max-w-md truncate">{itemContent.itemName}</p>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="flex justify-center gap-4 mt-8">
                    {generatePageNumbers().map((pageNum) => (
                        <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                                currentPage === pageNum
                                    ? 'bg-text text-bg shadow-btn-active'
                                    : 'bg-bg shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active'
                            }`}
                        >
                            {pageNum}
                        </button>
                    ))}
                </div>
            </main>
        </div>
    )
}