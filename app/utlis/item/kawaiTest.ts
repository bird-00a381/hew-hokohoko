"use server"

import jwt from "jsonwebtoken";
import {connectDB} from "@/app/lib/mongodb";
import {User} from "@/app/models/User";

const kawaiTest = async (token: string | null) => {
    await connectDB();
    if (!token) return null;
    try {
        console.log('\n\n\n\n\n\n---河合テスト---')
        console.log('\ntoken: ', token);
        if (token) {
            console.log(JSON.parse(token));
            const decoded = jwt.verify(JSON.parse(token), process.env.JWT_KEY!) as { _id: string };
            const userId = decoded?._id;
            console.log(userId);
        }
    } catch (err) {
        console.log('\nerr: ', err);
    }
}

export default kawaiTest