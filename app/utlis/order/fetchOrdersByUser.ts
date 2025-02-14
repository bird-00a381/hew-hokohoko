"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Order, OrderType} from "@/app/models/Order";
import fetchUser from "@/app/utlis/user/fetchUser";

const fetchOrdersByUser = async (token:string): Promise<OrderType[] | null> => {
    await connectDB();
    try {
        const listingUser = await fetchUser(token);
        if (!listingUser) return null;
        const orders = await Order.find({listingUserId: listingUser._id, orderStatus: 'pending_approval'}) as OrderType[];
        return JSON.parse(JSON.stringify(orders));
    } catch (err) {
        console.error(err);
        return null;
    }
}
export default fetchOrdersByUser