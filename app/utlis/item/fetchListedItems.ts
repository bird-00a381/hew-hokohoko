"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item} from "@/app/models/Item";
import jwt from "jsonwebtoken";


const fetchListedItems = async (token: string | null): Promise<string | null> => {
    await connectDB();
    try {
        if (!token) return null;
        const decoded = jwt.verify(token!, process.env.JWT_KEY!)
        const userId = decoded?._id;
        const items = await Item.find({listingUserId: userId});
        console.log(items);
        return JSON.stringify(items);
    } catch (err) {
        console.log(err);
        return null;
    }
}

export default fetchListedItems;