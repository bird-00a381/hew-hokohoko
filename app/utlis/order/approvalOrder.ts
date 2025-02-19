"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Order, OrderType} from "@/app/models/Order";
import fetchUserById from "@/app/utlis/user/fetchUserById";
import {Item, ItemType} from "@/app/models/Item";

const approvalOrder = async (listingUserId: string, orderId: string): Promise<{
    order: OrderType,
    requestItem: ItemType,
    listingItem: ItemType
} | null> => {
    await connectDB();
    try {
        const listingUser = await fetchUserById(listingUserId);
        if (!listingUser) return null;

        const updateOrder = await Order.findByIdAndUpdate(
            {_id: orderId, listingUserId: listingUser._id.toString(), orderStatus: 'pending_approval'},
            {orderStatus: 'approved',},
            {new: true}
        ) as OrderType | null;
        if (!updateOrder) return null;

        const deleteRequestItem = await Item.findByIdAndDelete(updateOrder.requestItemId);
        if (!deleteRequestItem) return null;
        const deleteListingItem = await Item.findByIdAndDelete(updateOrder.listingItemId);
        if (!deleteListingItem) return null;

        return {
            order: JSON.parse(JSON.stringify(updateOrder)),
            requestItem: JSON.parse(JSON.stringify(deleteRequestItem)),
            listingItem: JSON.parse(JSON.stringify(deleteListingItem)),
        }
    } catch (err) {
        console.error(err);
        return null;
    }
}
export default approvalOrder