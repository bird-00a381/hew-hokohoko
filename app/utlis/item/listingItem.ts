"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item} from "@/app/models/Item";
import fetchUser from "@/app/utlis/item/fetchUser";

const listingItemSA = async (token: string | null, itemName: string | null, itemDesc: string | null, itemImage: string | null) => {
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
            itemImage: itemImage
        });
        await newItem.save();
        console.log(newItem);

        // const one = await Item.findOne({listingUserId: newItem.listingUserId}).select("itemDesc")
        // console.log(one)

    } catch (err) {
        console.log(err)
    }
}

export default listingItemSA