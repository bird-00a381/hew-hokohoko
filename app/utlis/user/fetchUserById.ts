"use server"

import {connectDB} from "@/app/lib/mongodb";
import {User, UserType} from "@/app/models/User";

const fetchUserById = async (id: string): Promise<UserType | null> => {
    await connectDB();
    try {
        User.find()
        const user = await User.findOne({_id: id});
        return JSON.parse(JSON.stringify(user));
    }catch(err) {
        console.log(err);
        return null;
    }
}

export default fetchUserById;