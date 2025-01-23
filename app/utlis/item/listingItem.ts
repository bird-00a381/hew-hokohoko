"use server"

import {connectDB} from "@/app/lib/mongodb";
import jwt from "jsonwebtoken";
import {Item} from "@/app/models/Item";

const listingItemSA = async (token: string | null, itemName: string | null, itemDesc: string | null, itemImage: string | null) => {
    await connectDB();
    console.log(token)
    try {
        const decoded = jwt.verify(token!, process.env.JWT_KEY!)
        console.log(decoded)
        const listingUserId = decoded?._id
        const newItem = await Item.create({
            itemName: itemName,
            itemDesc: itemDesc,
            listingUserId: listingUserId,
            itemImage: itemImage
        })
        await newItem.save()
        console.log(newItem)

        // const one = await Item.findOne({listingUserId: newItem.listingUserId}).select("itemDesc")
        // console.log(one)

    } catch (err) {
        console.log(err)
    }
}

export default listingItemSA