"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item, ItemType} from "@/app/models/Item";
import fetchUser from "@/app/utlis/user/fetchUser";

const listingItemSA = async (
    token: string | null,
    itemName: string | null,
    itemDesc: string | null,
    itemImage: string | null,
    itemCategory: string | null,
    itemCondition: string | null,
): Promise<ItemType | null> => {
    await connectDB();
    try {
        const listingUser = await fetchUser(token);
        if (listingUser === null) {
            return null;
        }
        const listingUserId = listingUser?._id;
        const newItem = await Item.create({
            itemStatus: 'listing',
            itemName: itemName,
            itemDesc: itemDesc,
            listingUserId: listingUserId,
            itemImage: itemImage,
            itemCategory: itemCategory,
            itemCondition: itemCondition,
        });
        await newItem.save();
        return JSON.parse(JSON.stringify(newItem));

    } catch (err) {
        console.log(err)
        return null;
    }
}

export default listingItemSA