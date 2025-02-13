import mongoose, {ObjectId} from "mongoose";

export interface OrderType {
    _id: ObjectId;
    orderStatus: 'pending_approval' | 'approved' | 'canceled';
    listingItemId: string;
    listingUserId: string;
    requestItemId: string;
    requestUserId: string;
}

const OrderSchema = new mongoose.Schema({
        orderStatus: {
            type: String,
            enum: ['pending_approval', 'approved' , 'canceled'],// 承認待ち, 承認済み, キャンセル
        },
        listingItemId: {
            type: String,
            required: true,
        },
        listingUserId: {
            type: String,
            required: true,
        },
        requestItemId: {
            type: String,
            required: true,
        },
        requestUserId: {
            type: String,
            required: true,
        }
    },
    {timestamps: true,}
)

export const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);