import mongoose, {ObjectId} from "mongoose";

export interface ItemType {
    _id: ObjectId;
    itemStatus: 'listing' | 'request';
    listingUserId: string;
    itemName: string;
    itemDesc?: string;
    itemImage?: string;
    itemCategory?: 'none' | 'capsule_toy' | 'goods' | 'toy' | 'book' | 'clothing';
    itemCondition?: 'new' | 'like_new' | 'good' | 'poor';
    createdAt: Date;
}

const ItemSchema = new mongoose.Schema({
        itemStatus: {
            type: String,
            enum: ['listing', 'request'], // 出品中, 提示中
        },
        listingUserId: {
            type: String,
            minlength: 3,
            maxlength: 200,
            required: true
        },
        itemName: {
            type: String,
            min: 1,
            max: 20,
            required: true
        },
        itemDesc: {
            type: String,
            min: 1,
            max: 20,
            required: true

        },
        itemImage: {
            type: String,
            required: true
        },
        itemCategory: {
            type: String,
            enum: ['none' , 'capsule_toy' , 'goods' , 'toy' , 'book' , 'clothing'],
            required: true,
        },
        itemCondition: {
            type: String,
            enum: ['new' , 'like_new' , 'good' , 'poor'],
            required: true,
        }
    },
    {timestamps: true,}
);

export const Item = mongoose.models.Item || mongoose.model("Item", ItemSchema);