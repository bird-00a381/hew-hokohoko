"use server"

import {connectDB} from "@/app/lib/mongodb";
import {User} from "@/app/models/User";
import jwt from 'jsonwebtoken'

const loginUser = async (email: string): Promise<{ loginUser: string | null } | string | null> => {
    await connectDB();
    try {
        const loginUser: string | null = await User.findOne({email: email})
        if (loginUser?.email !== email){
            console.log("メールアドレスが違います。")
        }
        if (loginUser?.email == email) {
            console.log("メールアドレス認証完了。")

            console.log(loginUser)
            const encode: string = jwt.sign({
                _id: loginUser?._id.toString(),
                email: email
            }, process.env.JWT_KEY, {expiresIn: "2day"})

            console.log(encode)
            return {loginUser: JSON.stringify(encode)}
        }
    } catch (err) {
        console.log(err)
        return null
    }
}

export default loginUser