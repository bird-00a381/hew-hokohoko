"use client"

import Link from 'next/link'
// import {Swiper, SwiperSlide} from 'swiper/react'
// import {Navigation, Pagination, Autoplay} from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/autoplay'
import 'swiper/css/pagination'
import Image from 'next/image'
// import Register from "@/app/(auth)/register/page";
// import {useEffect} from "react";
// import listingItemSA from "@/app/utlis/item/listingItem";
import Slider from "@/app/components/Slider";
import {useEffect, useState} from "react";
import fetchItems from "@/app/utlis/item/fetchItems";
import {ItemType} from "@/app/models/Item";

export default function Home() {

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

    return (
        <>
            <Slider/>
            <section>
                <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">
                    アイテム一覧
                </h2>
                <div className="grid grid-cols-5 gap-6">
                    {itemsList?.map((itemContent) => (
                        <Link href={`/item-info/${itemContent._id.toString()}`} className="block"
                              key={itemContent._id.toString()}>
                            <div
                                className="bg-bg p-4 rounded-[20px] shadow-neumorph transition-all duration-200 ease-in-out hover:shadow-btn-hover active:shadow-btn-active active:opacity-85">
                                <div className="relative h-[150px] rounded-[4px]">
                                    <Image src={itemContent?.itemImage ? itemContent.itemImage : '/images/item_01.jpg'}
                                           alt="Product" layout="fill" objectFit="cover"
                                           className="rounded-[4px]"/>
                                </div>
                                <p className="mt-[3px] p-[5px] break-words max-w-md truncate">{itemContent.itemName}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </>
    )
}
