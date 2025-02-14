"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item, ItemType} from "@/app/models/Item";
import {Order, OrderType} from "@/app/models/Order";
import fetchUser from "@/app/utlis/user/fetchUser";

const createOrder = async (token: string, listingItemId: string, requestItemId: string): Promise<OrderType|null> => {
    await connectDB();
    try {
        const requestUser = await fetchUser(token);
        if (!requestUser) return null;
        const requestUserId = requestUser._id.toString();

        const listingItem = await Item.findOne({_id: listingItemId, itemStatus: 'listing'}) as ItemType | null;
        const requestItem = await Item.findOne({_id: requestItemId, itemStatus: 'request', listingUserId: requestUserId}) as ItemType | null;

        if (listingItem && requestItem) {
            const listingUserId = listingItem.listingUserId;
            const newOrder = await Order.create({
                orderStatus: 'pending_approval',
                listingItemId,
                listingUserId,
                requestItemId,
                requestUserId,
            });
            await newOrder.save();
            console.log('create order:', newOrder);
            return JSON.parse(JSON.stringify(newOrder));
        }
        return null;
    } catch (err) {
        console.error(err);
        return null;
    }
}
export default createOrder