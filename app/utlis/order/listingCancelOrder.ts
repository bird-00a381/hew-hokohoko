"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Order, OrderType} from "@/app/models/Order";
import fetchUserById from "@/app/utlis/user/fetchUserById";
import {Item, ItemType} from "@/app/models/Item";

const listingCancelOrder = async (listingUserId: string, orderId: string): Promise<{
    order: OrderType,
    item: ItemType
} | null> => {
    await connectDB();
    try {
        const listingUser = await fetchUserById(listingUserId);
        if (!listingUser) return null;

        const updateOrder = await Order.findByIdAndUpdate(
            {_id: orderId, listingUserId: listingUser._id.toString(), orderStatus: 'pending_approval'},
            {orderStatus: 'canceled',},
            {new: true}
        ) as OrderType | null;
        if (!updateOrder) return null;

        const deleteItem = await Item.findByIdAndDelete(updateOrder.requestItemId);
        if (!deleteItem) return null;

        return {
            order: JSON.parse(JSON.stringify(updateOrder)),
            item: JSON.parse(JSON.stringify(deleteItem)),
        }
    } catch (err) {
        console.error(err);
        return null;
    }
}
export default listingCancelOrder