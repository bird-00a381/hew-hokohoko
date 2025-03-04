"use client"

import {Suspense, useEffect, useState} from "react"
import Link from "next/link"
import Image from "next/image"
import {ChevronDown, ChevronUp, ChevronLeft, ChevronRight} from "lucide-react"
import type {ItemType} from "@/app/models/Item"
import fetchItems from "@/app/utlis/item/fetchItems"
import {useSearchParams} from "next/navigation"
import LoadingAnimation from "@/app/components/LoadingAnimation";

function SearchComponent() {
    const [selectedCategory, setSelectedCategory] = useState("")
    const [selectedCondition, setSelectedCondition] = useState("")
    const [sortBy, setSortBy] = useState("newest")
    const [currentPage, setCurrentPage] = useState(1)
    const [isCategoryOpen, setIsCategoryOpen] = useState(false)
    const [isConditionOpen, setIsConditionOpen] = useState(false)
    const [itemsList, setItemsList] = useState<ItemType[] | undefined>()
    const [filteredItems, setFilteredItems] = useState<ItemType[] | undefined>()

    const searchParams = useSearchParams()
    const searchQuery = searchParams?.get("q") || ""

    const itemsPerPage = 12
    const totalPages = Math.ceil((filteredItems?.length || 0) / itemsPerPage)

    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const getItems = async () => {
            setIsLoading(true)
            const response = await fetchItems()
            const responseParse = response ? JSON.parse(response) : []
            setItemsList(responseParse)
            setIsLoading(false)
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
                // case "likes":
                //   filtered.sort((a, b) => (b.likes || 0) - (a.likes || 0))
                //   break
                // case "comments":
                //   filtered.sort((a, b) => (b.comments?.length || 0) - (a.comments?.length || 0))
                //   break
                default: // newest
                    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            }

            setFilteredItems(filtered)
            setCurrentPage(1) // Reset to first page when filters change
        }
    }, [itemsList, searchQuery, selectedCategory, selectedCondition, sortBy])

    // const applyFilters = () => {
    //     // Filters are already applied in the useEffect above
    //     // This function is kept for future use if needed
    // }

    const paginatedItems = filteredItems?.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

    const handlePageChange = (newPage: number) => {
        setCurrentPage(newPage)
        window.scrollTo(0, 0) // Scroll to top when page changes
    }

    return (
        <div className="flex flex-col lg:flex-row flex-1 max-w-[1200px] mx-auto gap-5">
            {/* サイドバー */}
            <aside className="w-full lg:w-[250px] bg-bg p-5 rounded-[20px] shadow-neumorph h-fit">
                <nav className="space-y-4">
                    <div>
                        <p className="text-text text-xl font-medium text-center mb-4">
                            アイテムの絞り込み
                        </p>
                        <button
                            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                            className="w-full py-3 px-4 rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active flex justify-between items-center text-[1.05rem] font-medium"
                        >
                            カテゴリ
                            {isCategoryOpen ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
                        </button>
                        {isCategoryOpen && (
                            <div className="mt-3 space-y-3 pl-3">
                                {[
                                    {label: "カプセルトイ", value: "capsule_toy"},
                                    {label: "グッズ", value: "goods"},
                                    {label: "衣類", value: "clothing"},
                                    {label: "本・マンガ", value: "book"},
                                    {label: "おもちゃ・フィギュア", value: "toy"}
                                ].map((category) => (
                                    <button
                                        key={category.value}
                                        onClick={() => setSelectedCategory(category.value === selectedCategory ? "" : category.value)}
                                        className={`w-full py-2 px-3 rounded-full text-left font-medium transition-all duration-200 ${
                                            selectedCategory === category.value
                                                ? "bg-text shadow-input focus:shadow-input-focus text-bg"
                                                : "hover:shadow-[inset_1px_1px_2px_#BABECC,_inset_-2px_-2px_5px_#FFFFFF]"
                                        }`}
                                    >
                                        {category.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div>
                        <button
                            onClick={() => setIsConditionOpen(!isConditionOpen)}
                            className="w-full py-3 px-4 rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active flex justify-between items-center text-[1.05rem] font-medium"
                        >
                            状態
                            {isConditionOpen ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
                        </button>
                        {isConditionOpen && (
                            <div className="mt-3 space-y-3 pl-3">
                                {[
                                    {label: "新品・未使用", value: "new"},
                                    {label: "目立った傷や汚れなし", value: "like_new"},
                                    {label: "傷や汚れあり", value: "good"},
                                    {label: "全体的に状態が悪い", value: "poor"}
                                ].map((condition) => (
                                    <button
                                        key={condition.value}
                                        onClick={() => setSelectedCondition(condition.value === selectedCondition ? "" : condition.value)}
                                        className={`w-full py-2 px-3 rounded-full text-left font-medium transition-all duration-200 ${
                                            selectedCondition === condition.value
                                                ? "bg-text shadow-input focus:shadow-input-focus text-bg"
                                                : "hover:shadow-[inset_1px_1px_2px_#BABECC,_inset_-2px_-2px_5px_#FFFFFF]"
                                        }`}
                                    >
                                        {condition.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/*<button*/}
                    {/*    onClick={applyFilters}*/}
                    {/*    className="w-full p-4 mt-6 bg-text text-bg rounded-full shadow-neumorph transition-all duration-200 hover:shadow-btn-hover active:shadow-btn-active font-medium"*/}
                    {/*>*/}
                    {/*    この条件で絞り込む*/}
                    {/*</button>*/}
                </nav>
            </aside>

            {/* メインコンテンツ */}
            <main className="flex-1 lg:pl-8">
                <div className="flex justify-between items-start sm:items-center gap-5 mb-5">
                    <h1 className="p-4 shadow-neumorph rounded-full">
                        {searchQuery ? `"${searchQuery}"の検索結果` : "検索結果"}
                    </h1>
                    <div className="relative">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="appearance-none p-4 pr-12 rounded-full bg-bg text-text shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active"
                        >
                            <option value="newest">新しい順</option>
                            <option value="oldest">古い順</option>
                        </select>
                        <ChevronDown
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none text-text"/>
                    </div>
                </div>

                {isLoading ? (
                    <LoadingAnimation/>
                ) : (
                    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {paginatedItems?.map((itemContent) => (
                            <Link href={`/item-info/${itemContent._id.toString()}`} className="block"
                                  key={itemContent._id.toString()}>
                                <div
                                    className="bg-bg p-3 md:p-4 rounded-[20px] shadow-neumorph transition-all duration-200 ease-in-out hover:shadow-btn-hover active:shadow-btn-active active:opacity-85">
                                    <div className="relative rounded-lg aspect-square">
                                        <Image
                                            src={itemContent?.itemImage ? itemContent.itemImage : "/images/item_01.jpg"}
                                            alt="Product"
                                            layout="fill"
                                            objectFit="cover"
                                            className="rounded-lg"
                                        />
                                    </div>
                                    <p className="mt-[3px] p-[5px] break-words max-w-md truncate">{itemContent.itemName}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {/* ページネーション */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 sm:gap-4 mt-8 flex-wrap">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`w-8 h-8 sm:w-10 sm:h-10 p-0 rounded-full flex items-center justify-center transition-all duration-200 ${
                                currentPage === 1
                                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                    : "bg-bg shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active"
                            }`}
                        >
                            <ChevronLeft size={16} className="sm:size-20"/>
                        </button>
                        {Array.from({length: totalPages}, (_, i) => i + 1).map((pageNum) => (
                            <button
                                key={pageNum}
                                onClick={() => handlePageChange(pageNum)}
                                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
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
                            className={`w-8 h-8 sm:w-10 sm:h-10 p-0 rounded-full flex items-center justify-center transition-all duration-200 ${
                                currentPage === totalPages
                                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                    : "bg-bg shadow-neumorph hover:shadow-btn-hover active:shadow-btn-active"
                            }`}
                        >
                            <ChevronRight size={16} className="sm:size-20"/>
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
            <SearchComponent/>
        </Suspense>
    )
}