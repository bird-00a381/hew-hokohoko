import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({

        listingUserId: {
            type: String,
            unique: true,
            minlength: 3,
            maxlength: 200,
        },
        itemName: {
            type: String,
            min: 1,
            max: 20,
        },
        itemDesc: {
            type: String,
            min: 1,
            max: 20,
        },


    },
    {timestamps: true,}
)

export const Item = mongoose.models.Item || mongoose.model("Item", ItemSchema);