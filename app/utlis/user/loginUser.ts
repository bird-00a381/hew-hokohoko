"use server"

import {connectDB} from "@/app/lib/mongodb";
import {User} from "@/app/models/User";
import jwt from 'jsonwebtoken'
const loginUser = async (email: string): Promise<{ loginUser: string | null}|string | null> => {
    await connectDB();
    try {
        const loginUser: string | null = await User.findOne({email: email})
        console.log(loginUser)
        return {loginUser: JSON.stringify(loginUser) }
    } catch (err) {
        console.log(err)
        return null
    }
}

export default loginUser