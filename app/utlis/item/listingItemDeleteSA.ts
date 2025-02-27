"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item} from "@/app/models/Item";

const listingItemEditSA = async (itemId: string | null) => {
    await connectDB()
    console.log("itemId : " + itemId)
    try {
        const deleteItem = await Item.findByIdAndDelete(itemId)
        console.log("削除しました。" + deleteItem)
        return JSON.stringify(deleteItem);

    } catch (err) {
        console.log(err)
        return null;
    }
}

export default listingItemEditSA