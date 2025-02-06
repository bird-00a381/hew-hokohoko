"use server"

import jwt from "jsonwebtoken";
import {connectDB} from "@/app/lib/mongodb";
import {User, UserType} from "@/app/models/User";

const fetchUser = async (token: string | null): Promise<UserType | null> => {
    await connectDB();
    if (!token) return null;
    try {
        const decoded = jwt.verify(JSON.parse(token), process.env.JWT_KEY!) as { _id: string };
        const userId = decoded?._id;
        const userData = await User.findOne({_id: userId});
        return JSON.parse(JSON.stringify(userData));
    } catch (err) {
        if (err instanceof jwt.TokenExpiredError) {
            console.log('トークンの期限が切れています');
        } else {
            console.log(err);
        }
        return null;
    }
}

export default fetchUser