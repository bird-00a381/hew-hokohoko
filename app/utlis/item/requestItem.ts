"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item, ItemType} from "@/app/models/Item";
import fetchUser from "@/app/utlis/user/fetchUser";

const requestItemSA = async (
    token: string | null,
    itemName: string | null,
    itemDesc: string | null,
    itemImage: string | null,
    itemCategory: string | null,
    itemCondition: string | null,
): Promise<ItemType | null> => {
    await connectDB();
    if (!token) return null;
    try {
        const listingUser = await fetchUser(token);
        if (!listingUser) return null;

        const newItem = await Item.create({
            itemStatus: 'request',
            itemName: itemName,
            itemDesc: itemDesc,
            listingUserId: listingUser._id.toString(),
            itemImage: itemImage,
            itemCategory: itemCategory,
            itemCondition: itemCondition,
        });
        await newItem.save();
        console.log('request item:', newItem);
        return JSON.parse(JSON.stringify(newItem));

    } catch (err) {
        console.log(err);
        return null;
    }
}

export default requestItemSA