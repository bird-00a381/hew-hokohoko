"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Order, OrderStatus, OrderType} from "@/app/models/Order";

const fetchOrderById = async (orderId: string, orderStatus?: OrderStatus): Promise<OrderType | null> => {
    await connectDB();
    try {
        const query = {_id: orderId } as Record<string, string>;
        if (orderStatus) query.orderStatus = orderStatus;

        const order = await Order.findOne(query);
        if (!order) return null;
        return JSON.parse(JSON.stringify(order));
    } catch (err) {
        console.error(err);
        return null;
    }
}
export default fetchOrderById