"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item, ItemType} from "@/app/models/Item";

const fetchItemById = async (itemId: string, itemStatus: string): Promise<ItemType | null> => {
    await connectDB();
    try {
        const item = await Item.findOne({_id: itemId, itemStatus: itemStatus});
        if (!item) return null;
        return JSON.parse(JSON.stringify(item));
    }catch(err) {
        console.log(err);
        return null;
    }
}

export default fetchItemById;