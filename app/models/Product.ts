import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({

        userId: {
            type: String,
            unique: true,
            minlength: 3,
            maxlength: 200,
        },
        prodctname: {
            type: String,
            unique: true,
            required: true,
            min: 1,
            max: 20,
        },
        password: {
            type: String,
            min: 6,
            max: 20,
        },
        email: {
            type: String,
            unique: true,
            required: true,
            min: 6,
            max: 30,
        }

    },
    {timestamps: true,}
)

export const ProductSchema = mongoose.model("User", ProductSchema);