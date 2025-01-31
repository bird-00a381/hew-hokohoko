"use server"

import {connectDB} from "@/app/lib/mongodb";
import jwt from "jsonwebtoken";
import {Item, ItemType} from "@/app/models/Item";
import {LoginDataType} from "@/app/models/User";

const requestItemSA = async (token: string | null, itemName: string | null, itemDesc: string | null, itemImage: string | null): Promise<ItemType|null> => {
    await connectDB();
    try {
        const decoded = jwt.verify(token!, process.env.JWT_KEY!) as LoginDataType;
        const listingUserId = decoded?._id;
        const newItem = await Item.create({
            itemStatus: 'request',
            itemName: itemName,
            itemDesc: itemDesc,
            listingUserId: listingUserId,
            itemImage: itemImage
        });
        await newItem.save();
        console.log(newItem);
        return newItem;

    } catch (err) {
        console.log(err);
        return null;
    }
}

export default requestItemSA