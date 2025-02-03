"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item} from "@/app/models/Item";
import jwt from "jsonwebtoken";
import {LoginDataType} from "@/app/models/User";
import fetchUser from "@/app/utlis/item/fetchUser";


const fetchListedItems = async (token: string | null): Promise<string | null> => {
    await connectDB();
    try {
        if (!token) return null;
        const userStr = await fetchUser(token);
        if (!userStr) return null;
        const user = JSON.parse(userStr) as {_id: string};
        const items = await Item.find({listingUserId: user._id, itemStatus: 'listing'});
        return JSON.stringify(items);
    } catch (err) {
        console.log(err);
        return null;
    }
}

export default fetchListedItems;