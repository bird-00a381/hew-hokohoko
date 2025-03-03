import mongoose, {ObjectId} from "mongoose";

export interface UserType {
    _id: ObjectId;
    userId: string;
    username: string;
    password: string;
    email: string;
    icon: string;
    bio: string;
}

const UserSchema = new mongoose.Schema({
        userId: {
            type: String,
            unique: true,
            minlength: 3,
            maxlength: 200,
        },
        username: {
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
        },
        icon: {
            type: String,
            required: true
        },
        bio: {
            type: String,
            max: 200,
        }

    },
    {timestamps: true,}
)

export const User = mongoose.models.User || mongoose.model("User", UserSchema);