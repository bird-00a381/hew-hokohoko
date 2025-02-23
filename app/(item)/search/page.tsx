"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Filter } from "lucide-react"
import type { ItemType } from "@/app/models/Item"
import fetchItems from "@/app/utlis/item/fetchItems"
import { useSearchParams } from "next/navigation"

function SearchComponent() {
    const [selectedCategory, setSelectedCategory] = useState("")
    const [selectedCondition, setSelectedCondition] = useState("")
    const [sortBy, setSortBy] = useState("newest")
    const [currentPage, setCurrentPage] = useState(1)
    const [isCategoryOpen, setIsCategoryOpen] = useState(false)
    const [isConditionOpen, setIsConditionOpen] = useState(false)
    const [isFilterOpen, setIsFilterOpen] = useState(false)
    const [itemsList, setItemsList] = useState<ItemType[] | undefined>()
    const [filteredItems, setFilteredItems] = useState<ItemType[] | undefined>()

    const searchParams = useSearchParams()
    const searchQuery = searchParams?.get("q") || ""

    const itemsPerPage = 12
    const totalPages = Math.ceil((filteredItems?.length || 0) / itemsPerPage)

    useEffect(() => {
        const getItems = async () => {
            const response = await fetchItems()
            const responseParse = response ? JSON.parse(response) : []
            setItemsList(responseParse)
        }
        getItems()
    }, [])

    useEffect(() => {
        if (itemsList) {
            let filtered = itemsList.filter((item) => item.itemName.toLowerCase().includes(searchQuery.toLowerCase()))

            if (selectedCategory) {
                filtered = filtered.filter((item) => item.itemCategory === selectedCategory)
            }

            if (selectedCondition) {
                filtered = filtered.filter((item) => item.itemCondition === selectedCondition)
            }

            switch (sortBy) {
                case "oldest":
                    filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
                    break
                default:
                    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            }

            setFilteredItems(filtered)
            setCurrentPage(1)
        }
    }, [itemsList, searchQuery, selectedCategory, selectedCondition, sortBy])

    const paginatedItems = filteredItems?.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

    const handlePageChange = (newPage: number) => {
        setCurrentPage(newPage)
        window.scrollTo(0, 0)
    }

    return (
        <div className="flex flex-col md:flex-row gap-6 max-w-[1200px] mx-auto p-4">
            {/* モバイルフィルターボタン */}
            <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="md:hidden flex items-center justify-center gap-2 p-4 bg-bg rounded-full shadow-neumorph"
            >
                <Filter size={20} />
                フィルター
            </button>

            {/* サイドバー */}
            <aside
                className={`
                md:w-[250px] bg-bg p-6 rounded-[20px] shadow-neumorph h-fit
                ${isFilterOpen ? "block" : "hidden"} md:block
            `}
            >
                <nav className="space-y-4">
                    <div>
                        <button
                            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                            className="w-full py-3 px-4 rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active flex justify-between items-center text-[1.05rem] font-bold"
                        >
                            カテゴリから探す
                            {isCategoryOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>
                        {isCategoryOpen && (
                            <div className="mt-3 space-y-3 pl-2">
                                {["カプセルトイ", "グッズ", "衣類", "本・マンガ", "おもちゃ・フィギュア"].map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => setSelectedCategory(category === selectedCategory ? "" : category)}
                                        className={`w-full py-2 px-3 rounded-full text-left transition-all duration-200 ${
                                            selectedCategory === category
                                                ? "bg-bg shadow-input focus:shadow-input-focus text-text"
                                                : "hover:shadow-[inset_1px_1px_2px_#BABECC,_inset_-2px_-2px_5px_#FFFFFF]"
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
                            {isConditionOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>
                        {isConditionOpen && (
                            <div className="mt-3 space-y-3 pl-2">
                                {["新品・未使用", "目立った傷や汚れなし", "傷や汚れあり", "全体的に状態が悪い"].map((condition) => (
                                    <button
                                        key={condition}
                                        onClick={() => setSelectedCondition(condition === selectedCondition ? "" : condition)}
                                        className={`w-full py-2 px-3 rounded-full text-left transition-all duration-200 ${
                                            selectedCondition === condition
                                                ? "bg-bg shadow-input focus:shadow-input-focus text-text"
                                                : "hover:shadow-[inset_1px_1px_2px_#BABECC,_inset_-2px_-2px_5px_#FFFFFF]"
                                        }`}
                                    >
                                        {condition}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </nav>
            </aside>

            {/* メインコンテンツ */}
            <main className="flex-1">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <h1 className="p-4 shadow-neumorph rounded-full text-lg">
                        {searchQuery ? `"${searchQuery}"の検索結果` : "検索結果"}
                    </h1>
                    <div className="relative w-full md:w-auto">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="w-full md:w-auto appearance-none p-4 pr-12 rounded-full bg-bg text-text shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active"
                        >
                            <option value="newest">新しい順</option>
                            <option value="oldest">古い順</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-text" />
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {paginatedItems?.map((itemContent) => (
                        <Link href={`/item-info/${itemContent._id.toString()}`} key={itemContent._id.toString()} className="block">
                            <div className="bg-bg p-3 rounded-[20px] shadow-neumorph transition-all duration-200 ease-in-out hover:shadow-btn-hover active:shadow-btn-active">
                                <div className="relative aspect-square rounded-[4px] overflow-hidden">
                                    <Image
                                        src={itemContent?.itemImage ? itemContent.itemImage : "/images/item_01.jpg"}
                                        alt="Product"
                                        fill
                                        className="object-cover rounded-[4px]"
                                    />
                                </div>
                                <p className="mt-2 px-2 text-sm md:text-base truncate">{itemContent.itemName}</p>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* ページネーション */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 md:gap-4 mt-8">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`w-8 h-8 md:w-10 md:h-10 p-0 rounded-full flex items-center justify-center transition-all duration-200 ${
                                currentPage === 1
                                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                    : "bg-bg shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active"
                            }`}
                        >
                            <ChevronLeft size={16} />
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                            <button
                                key={pageNum}
                                onClick={() => handlePageChange(pageNum)}
                                className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                                    currentPage === pageNum
                                        ? "bg-text text-bg shadow-btn-active"
                                        : "bg-bg shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active"
                                }`}
                            >
                                {pageNum}
                            </button>
                        ))}
                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className={`w-8 h-8 md:w-10 md:h-10 p-0 rounded-full flex items-center justify-center transition-all duration-200 ${
                                currentPage === totalPages
                                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                    : "bg-bg shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active"
                            }`}
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                )}
            </main>
        </div>
    )
}

export default function Search() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchComponent />
        </Suspense>
    )
}

