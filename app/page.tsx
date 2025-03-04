"use client"

import Link from 'next/link'
// import {Swiper, SwiperSlide} from 'swiper/react'
// import {Navigation, Pagination, Autoplay} from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/autoplay'
import 'swiper/css/pagination'
import './globals.css';
import Image from 'next/image'
import Slider from "@/app/components/Slider";
import {useEffect, useState} from "react";
import fetchItems from "@/app/utlis/item/fetchItems";
import {ItemType} from "@/app/models/Item";
import LoadingAnimation from "@/app/components/LoadingAnimation";

export default function Home() {
    const [itemsList, setItemsList] = useState<ItemType[] | undefined>()
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const getItem = async () => {
            setIsLoading(true)
            const response = await fetchItems()
            const responseParse = response ? JSON.parse(response) : []
            setItemsList(responseParse)
            setIsLoading(false)
        }
        getItem()
    }, [])

    return (
        <>
            <Slider/>
            <section>
                <h2 className="inline-block py-3 px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">
                    アイテム一覧
                </h2>
                {isLoading ? (
                    <LoadingAnimation/>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                        {itemsList?.map((itemContent) => (
                            <Link href={`/item-info/${itemContent._id.toString()}`} className="block"
                                  key={itemContent._id.toString()}>
                                <div
                                    className="bg-bg p-3 md:p-4 rounded-[20px] shadow-neumorph transition-all duration-200 ease-in-out hover:shadow-btn-hover active:shadow-btn-active active:opacity-85">
                                    <div className="relative rounded-lg aspect-square">
                                        <Image src={itemContent?.itemImage || '/images/item_01.jpg'}
                                               alt="Product"
                                               layout="fill"
                                               objectFit="cover"
                                               quality={20}
                                               className="rounded-lg"/>
                                    </div>
                                    <p className="mt-[3px] p-[5px] break-words max-w-md truncate">{itemContent.itemName}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </>
    )
}
