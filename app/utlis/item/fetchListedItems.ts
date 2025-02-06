"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item, ItemType} from "@/app/models/Item";
import jwt from "jsonwebtoken";
import {LoginDataType} from "@/app/models/User";
import fetchUser from "@/app/utlis/item/fetchUser";


const fetchListedItems = async (token: string | null): Promise<ItemType[] | null> => {
    await connectDB();
    try {
        if (!token) return null;
        const user = await fetchUser(token);
        if (!user) return null;
        const items = await Item.find({listingUserId: user._id, itemStatus: 'listing'});
        return JSON.parse(JSON.stringify(items));
    } catch (err) {
        console.log(err);
        return null;
    }
}

export default fetchListedItems;