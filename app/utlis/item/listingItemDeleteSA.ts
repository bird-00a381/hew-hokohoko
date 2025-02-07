"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item} from "@/app/models/Item";
import fetchUser from "@/app/utlis/user/fetchUser";

const listingItemEditSA = async (token: string | null, itemId: string | null ) => {
    await connectDB()
    console.log("token : " + token, "itemId : " +  itemId)
    try {
        const listingUser = await fetchUser(token);
        if (listingUser === null) {
            return null;
        }

        const searchItem = await Item.findById(itemId);
        if (searchItem.listingUserId == listingUser._id.toString()) {
            console.log("出品者本人です")
            console.log("探してきたアイテム" + searchItem)
            const deleteItem = await Item.findByIdAndDelete(itemId)
            console.log("削除しました。"+deleteItem)
            return deleteItem;
        } else {
            console.log("出品者とは違うユーザーです")
            return null;
        }

    } catch (err) {
        console.log(err)
        return null;
    }
}

export default listingItemEditSA