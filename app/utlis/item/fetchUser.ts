"use server"

import jwt from "jsonwebtoken";
import {connectDB} from "@/app/lib/mongodb";
import {User} from "@/app/models/User";

const fetchUser = async (token: string | null) => {
    await connectDB();
    try {
        const decoded = jwt.verify(token!, process.env.JWT_KEY!) as { _id: string };
        const userId = decoded?._id;
        const userData = await User.findOne({_id: userId});
        return JSON.stringify(userData);
    } catch (err) {
        console.log(err);
        return null;
    }
}

export default fetchUser