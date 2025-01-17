"use server"

import {connectDB} from "@/app/lib/mongodb";
import jwt from "jsonwebtoken";
import {Item} from "@/app/models/Item";
import {$exists} from "sift";

const listingItemEditSA = async (token: string | null, itemId: string | null ) => {
    await connectDB()
    console.log("token : " + token, "itemId : " +  itemId)
    try {
        const decoded = await jwt.verify(token!, process.env.JWT_KEY!)
        if (!decoded) {
            console.log("ログインしてください")
            return null
        } else {
            const listingUserId = decoded?._id
            const searchItem = await Item.findById(itemId)
            console.log("ログインしているユーザー" + listingUserId)

            if (searchItem.listingUserId == listingUserId) {
                console.log("出品者本人です")
                console.log("探してきたアイテム" + searchItem)
                const deleteItem = await Item.findByIdAndDelete(itemId)
                console.log("削除しました。"+deleteItem)
                return deleteItem

            } else {
                console.log("出品者とは違うユーザーです")
                return null
            }
        }

    } catch (err) {
        console.log(err)
        return null
    }
}

export default listingItemEditSA