"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Order, OrderType} from "@/app/models/Order";
import fetchUser from "@/app/utlis/user/fetchUser";

const fetchOrdersByRequestUser = async (token:string): Promise<OrderType[] | null> => {
    await connectDB();
    try {
        const requestUser = await fetchUser(token);
        if (!requestUser) return null;
        const orders = await Order.find({requestUserId: requestUser._id, orderStatus: 'pending_approval'}) as OrderType[];
        return JSON.parse(JSON.stringify(orders));
    } catch (err) {
        console.error(err);
        return null;
    }
}
export default fetchOrdersByRequestUser