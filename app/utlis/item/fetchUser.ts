"use server"

import jwt from "jsonwebtoken";
import {connectDB} from "@/app/lib/mongodb";
import {User} from "@/app/models/User";

const fetchUser = async (token: string | null) => {
    await connectDB();
    console.log(token)
    try {
        const decoded = jwt.verify(token!, process.env.JWT_KEY!)
        console.log(decoded)
        const userId = decoded?._id
        const userData = await User.findOne({_id: userId})
        console.log(userData)
        return JSON.stringify(userData)
    } catch (err) {
        console.log(err)
        return null
    }
}

export default fetchUser