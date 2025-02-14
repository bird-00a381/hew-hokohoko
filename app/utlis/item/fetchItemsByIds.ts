"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item, ItemType} from "@/app/models/Item";

const fetchItemsByIds = async (ids:string[]): Promise<ItemType[] | null> => {
    await connectDB();
    try {
        const items = await Item.find({_id: { $in: ids }});
        return JSON.parse(JSON.stringify(items));
    }catch(err) {
        console.log(err);
        return null;
    }
}

export default fetchItemsByIds;