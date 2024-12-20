"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item} from "@/app/models/Item";

const detailItemSA = async (id : string | null) => {
    await connectDB()
    console.log(id)
    try {
        const detailItem = await Item.findOne({_id: id})
        console.log(detailItem)
        return JSON.stringify(detailItem)
    } catch (err) {
        console.log(err)
        return null
    }
}
export default detailItemSA