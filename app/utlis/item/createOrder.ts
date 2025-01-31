"use server"

import {connectDB} from "@/app/lib/mongodb";
import jwt from "jsonwebtoken";
import {Item} from "@/app/models/Item";
import {LoginDataType} from "@/app/models/User";
import {Order, OrderType} from "@/app/models/Order";

const createOrder = async (token: string, listingItemId: string, requestItemId: string): Promise<OrderType|null> => {
    await connectDB();
    try {
        const decoded = jwt.verify(token!, process.env.JWT_KEY!) as LoginDataType;

        const listingItem = await Item.findOne({_id: listingItemId, itemStatus: 'listing'});
        const requestItem = await Item.findOne({_id: requestItemId, itemStatus: 'request'});

        if (decoded && listingItem && requestItem) {
            const newOrder = await Order.create({
                orderStatus: 'pending_approval',
                listingItemId,
                requestItemId,
                requestUserid: decoded._id,
            });
            await newOrder.save();
            console.log(newOrder);
            return newOrder;
        }
        return null;
    } catch (err) {
        console.log(err);
        return null;
    }
}

export default createOrder