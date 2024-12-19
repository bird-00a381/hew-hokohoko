"use client"
import Link from 'next/link'
import Image from 'next/image'
import Register from "@/app/(auth)/register/page";
import {useEffect} from "react";
import listingItemSA from "@/app/utlis/item/listingItem";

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
            <div className="relative mb-[50px]">
                <div className="w-[80%] mx-auto h-[320px] bg-[#BABECC] rounded-[20px] shadow-neumorph">
                    <Image src="/images/item_00.jpg" alt="Featured item" layout="fill" objectFit="contain"/>
                </div>
                {/*<div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex">*/}
                {/*  <span className="w-2.5 h-2.5 rounded-full bg-white mx-1.5 cursor-pointer shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFF]"></span>*/}
                {/*  <span className="w-2.5 h-2.5 rounded-full bg-text mx-1.5 cursor-pointer"></span>*/}
                {/*  <span className="w-2.5 h-2.5 rounded-full bg-white mx-1.5 cursor-pointer shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFF]"></span>*/}
                {/*</div>*/}
            </div>

            <section className="mb-[50px]">
                <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">
                    ブースト中のアイテム
                </h2>
                <div className="grid grid-cols-5 gap-6">
                    {[...Array(12)].map((_, i) => (
                        <ProductItem key={i} imageSrc={"/images/item_01.jpg"}/>
                        // <ProductItem key={i} imageSrc={`/images/item_${String(i + 13).padStart(2, '0')}.jpg`} />

                    ))}
                </div>
            </section>

            <section>
                <h2 className="inline-block py-[15px] px-5 text-2xl font-normal mb-5 text-text rounded-full shadow-neumorph">
                    アイテム一覧
                </h2>
                <div className="grid grid-cols-5 gap-6">
                    {[...Array(12)].map((_, i) => (
                        <ProductItem key={i} imageSrc={"/images/next.svg"}/>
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
                    <Image src={imageSrc} alt="Product" layout="fill" objectFit="contain"/>
                </div>
                <p className="mt-[3px] p-[5px]">アイテム名が入ります</p>
            </div>
        </Link>
    )
}