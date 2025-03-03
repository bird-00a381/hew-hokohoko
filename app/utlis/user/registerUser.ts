"use server";
import {connectDB} from "@/app/lib/mongodb";
import {User} from "@/app/models/User";
import {v4 as uuidv4} from "uuid";


const registerUser = async (
    username: string,
    password: string,
    email: string,
    icon: string,
    bio: string,
): Promise<{ newUser: string } | null> => {
    await connectDB();
    try {
        const userId = uuidv4();
        const newUser = await User.create({
            userId: userId,
            username: username,
            email: email,
            password: password,
            icon: icon,
            bio: bio,
        });
        await newUser.save();
        return {newUser: JSON.stringify(newUser)}
    } catch (err) {
        console.log(err);
        return null;
    }
}

export default registerUser;