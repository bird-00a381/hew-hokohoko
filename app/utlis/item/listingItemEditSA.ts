"use server"

import {connectDB} from "@/app/lib/mongodb";
import jwt from "jsonwebtoken";
import {Item} from "@/app/models/Item";
import {$exists} from "sift";

const listingItemEditSA = async (token: string | null, itemId: string | null, itemName: string | null, itemDesc: string | null) => {
    await connectDB()
    console.log("token : " + token, "itemId : " + itemId, "itemName : " + itemName, "itemDesc : " + itemDesc)
    try {
        const decoded = await jwt.verify(token!, process.env.JWT_KEY!)
        if (!decoded) {
            console.log("ログインしてください")
            return null
        } else {
            const listingUserId = decoded?._id
            console.log("ログインしているユーザー" + listingUserId)
            const searchItem = await Item.findById(itemId)
            if (searchItem.listingUserId == listingUserId) {
                console.log("出品者本人です")
                console.log("探してきたアイテム" + searchItem)
                // アイテムの更新の場合はupdateOneを使用する方がいい。→アイテムを投稿した本人かを確認するため
                // findByIdAndUpdateは検索と削除を同時に行ってしまうため、本人確認ができない。
                const updateItem = await searchItem.updateOne({$set : {itemName : itemName,itemDesc : itemDesc}},{new :true})
                // 検索と更新の二つを実行するやり方
                // $set　→　HTTPメソッドでいうPOST , $pushはArray用→HTTPメソッドでいうpost（フォローとか配列で管理指定売るものに挿入）,
                // $pullははArray用→HTTPメソッドでいうdelete（フォローとか配列で管理するものから取り除く）
                // const updateItem = await Item.findByIdAndUpdate(itemId, {
                //     $set: {
                //         itemName: itemName,
                //         itemDesc: itemDesc
                //     }
                // }, {new: true})
                console.log(updateItem)
                return updateItem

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