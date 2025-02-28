import {ItemType} from "@/app/models/Item";
import React, {useEffect, useState} from "react";
import getCategoryName from "@/app/utlis/item/getCategoryName";
import getConditionName from "@/app/utlis/item/getConditionName";


export default function ItemDetailInfo({item}: { item: ItemType | null }) {
    const [itemCondition, setItemCondition] = useState<string | null>('');
    const [itemCategory, setItemCategory] = useState<string | null>('');

    useEffect(() => {
        if (item?.itemCategory && item.itemCondition) {
            setItemCategory(getCategoryName(item.itemCategory));
        }
        if (item?.itemCondition) {
            setItemCondition(getConditionName(item.itemCondition));
        }
    }, [item]);

    return (
        <div className="bg-bg rounded-[20px] shadow-neumorph p-5">
            <h2 className="text-xl mb-4 font-medium">アイテムの情報</h2>
            <div className="flex flex-col gap-4">
                <div className="flex flex-col md:flex-row border-b border-[#BABECC]">
                    <div className="font-medium w-full md:w-1/4 py-2 md:py-4">カテゴリ</div>
                    <div className="w-full md:w-3/4 py-2 md:py-4">{itemCategory}</div>
                </div>
                <div className="flex flex-col md:flex-row border-b border-[#BABECC]">
                    <div className="font-medium w-full md:w-1/4 py-2 md:py-4">アイテムの状態</div>
                    <div className="w-full md:w-3/4 py-2 md:py-4">{itemCondition}</div>
                </div>
                <div className="flex flex-col md:flex-row">
                    <div className="font-medium w-full md:w-1/4 py-2 md:py-4">アイテムの説明</div>
                    <div className="w-full md:w-3/4 py-2 md:py-4">{item?.itemDesc}</div>
                </div>
            </div>
        </div>
    )
}