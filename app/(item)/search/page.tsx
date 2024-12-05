'use client'

import {useState} from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {ChevronDown, ChevronUp} from 'lucide-react'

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
                className="w-[250px] bg-[#EBECF0] p-6 rounded-[20px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] h-fit">
                <nav className="space-y-4">
                    <div>
                        <button
                            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                            className="w-full py-3 px-4 rounded-[99px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] transition-all duration-200 hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF] flex justify-between items-center text-[1.05rem] font-bold"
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
                                        className={`w-full py-2 px-3 rounded-[99px] text-left transition-all duration-200 ${
                                            selectedCategory === category
                                                ? 'bg-[#EBECF0] shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] text-[#61677C]'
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
                            className="w-full py-3 px-4 rounded-[99px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] transition-all duration-200 hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF] flex justify-between items-center text-[1.05rem] font-bold"
                        >
                            商品の状態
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
                                        className={`w-full py-2 px-3 rounded-[99px] text-left transition-all duration-200 ${
                                            selectedCondition === condition
                                                ? 'bg-[#EBECF0] shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] text-[#61677C]'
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
                        className="w-full p-4 mt-6 bg-[#61677C] text-[#EBECF0] rounded-[320px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] transition-all duration-200 hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF]">
                        この条件で絞り込む
                    </button>
                </nav>
            </aside>

            {/* メインコンテンツ - 変更なし */}
            <main className="flex-1 pl-8">
                <div className="flex justify-between items-center mb-5">
                    <h1 className="text-2xl m-0">検索結果</h1>
                    <div className="relative">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="appearance-none pr-8 shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF]"
                        >
                            <option value="newest">新しい順</option>
                            <option value="oldest">古い順</option>
                            <option value="likes">いいね！の多い順</option>
                            <option value="comments">コメントの多い順</option>
                        </select>
                        <ChevronDown
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none text-[#61677C]"/>
                    </div>
                </div>

                <div className="grid grid-cols-4 gap-6">
                    {[...Array(12)].map((_, i) => (
                        <Link href="/item-info" key={i} className="no-underline">
                            <div
                                className="bg-[#EBECF0] p-4 rounded-[20px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] transition-all duration-100 hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF]">
                                <div className="relative aspect-square mb-2 rounded">
                                    <Image
                                        src={`/images/item_00.jpg`}
                                        // src={`/images/item_${String(i + 1).padStart(2, '0')}.jpg`}
                                        alt="商品画像"
                                        layout="fill"
                                        objectFit="contain"
                                        className="rounded"
                                    />
                                </div>
                                <p className="text-sm m-0">アイテム名が入ります</p>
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
                                    ? 'bg-[#61677C] text-[#EBECF0] shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF]'
                                    : 'bg-[#EBECF0] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF]'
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