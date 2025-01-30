import mongoose, {ObjectId} from "mongoose";

export interface ItemType {
    _id: ObjectId;
    itemType: 'listing' | 'request';
    listingUserId: string;
    itemName: string;
    itemDesc?: string;
    itemImage?: string;
}

const ItemSchema = new mongoose.Schema({
        itemType: {
            type: String,
            enum: ['listing', 'request'],
        },
        listingUserId: {
            type: String,
            minlength: 3,
            maxlength: 200,
            required : true
        },
        itemName: {
            type: String,
            min: 1,
            max: 20,
            required : true
        },
        itemDesc: {
            type: String,
            min: 1,
            max: 20,
            required : true

        },
        itemImage: {
            type: String,
            required : true
        }

    },
    {timestamps: true,}
)

export const Item = mongoose.models.Item || mongoose.model("Item", ItemSchema);