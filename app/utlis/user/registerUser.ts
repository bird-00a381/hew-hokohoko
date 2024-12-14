"use server";

import { connectDB } from "@/app/lib/mongodb";
import {User} from "@/app/models/User";
import {v4 as uuidv4} from "uuid"

export default async function registerUser(username:string, password:string, email:string): Promise<{ newUser: string } | null> {
    await connectDB();
    console.log("データベース接続");
    try {
        const userId = uuidv4()
        const newUser  = await User.create({userId, username : username, email : email , password : password})
        await newUser.save()
        console.log("success")
        return {newUser : JSON.stringify(newUser)}

    } catch (err) {
        console.log(err)
        return null
    }
}