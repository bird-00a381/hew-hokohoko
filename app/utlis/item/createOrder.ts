"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item} from "@/app/models/Item";
import {Order, OrderType} from "@/app/models/Order";
import fetchUser from "@/app/utlis/item/fetchUser";

const createOrder = async (token: string, listingItemId: string, requestItemId: string): Promise<OrderType|null> => {
    await connectDB();
    console.log('-----createOrder-----\n\n\n\n');
    try {
        const requestUser = await fetchUser(token);
        console.log('if 1: ', Boolean(requestUser));
        if (!requestUser) return null;
        const requestUserId = requestUser._id.toString();

        const listingItem = await Item.findOne({_id: listingItemId, itemStatus: 'listing'});
        const requestItem = await Item.findOne({_id: requestItemId, itemStatus: 'request', listingUserId: requestUserId});
        console.log('if 2: ',Boolean(listingItem), Boolean(requestItem));

        if (listingItem && requestItem) {
            const newOrder = await Order.create({
                orderStatus: 'pending_approval',
                listingItemId,
                requestItemId,
                requestUserid: requestUserId,
            });
            await newOrder.save();
            console.log('create order:', newOrder);
            return JSON.parse(JSON.stringify(newOrder));
        }
        return null;
    } catch (err) {
        console.log(err);
        return null;
    }
}

export default createOrder