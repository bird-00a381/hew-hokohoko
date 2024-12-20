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
import {useEffect} from "react";
import listingItemSA from "@/app/utlis/item/listingItem";
import Slider from "@/app/components/Slider";

export default function Home() {
    useEffect(() => {
        const token = localStorage.getItem("token")

        const listingItems = async () => {
            const response = await listingItemSA(token)
            console.log(response)
        }
        listingItems()
    }, []);

    return (
        <>
            <Slider/>

            <section>
                <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">
                    アイテム一覧
                </h2>
                <div className="grid grid-cols-5 gap-6">
                    {[...Array(12)].map((_, i) => (
                        <ProductItem key={i} imageSrc={"/images/item_01.jpg"}/>
                        // <ProductItem key={i} imageSrc={`/images/item_${String(i + 13).padStart(2, '0')}.jpg`} />
                    ))}
                </div>
            </section>
        </>
    )
}

function ProductItem({imageSrc}: { imageSrc: string }) {
    return (
        <Link href="/item-info" className="block">
            <div
                className="bg-bg p-4 rounded-[20px] shadow-neumorph transition-all duration-200 ease-in-out hover:shadow-btn-hover active:shadow-btn-active active:opacity-85">
                <div className="relative h-[150px] rounded-[4px]">
                    <Image src={imageSrc} alt="Product" layout="fill" objectFit="cover" className="rounded-[4px]"/>
                </div>
                <p className="mt-[3px] p-[5px]">アイテム名が入ります</p>
            </div>
        </Link>
    )
}