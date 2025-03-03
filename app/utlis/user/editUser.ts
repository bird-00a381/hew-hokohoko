"use server"

import {connectDB} from "@/app/lib/mongodb";
import {User, UserType} from "@/app/models/User";

const editUser = async (
    userId: string | null,
    username: string,
    email: string,
    password: string,
    icon: string,
): Promise<UserType | null> => {

    await connectDB();

    try {
        const updateFields: Partial<UserType> = {};

        if (username.trim() !== '') updateFields.username = username;
        if (email.trim() !== '') updateFields.email = email;
        if (password.trim() !== '') updateFields.password = password;
        if (icon.trim() !== '') updateFields.icon = icon;

        if (Object.keys(updateFields).length === 0) return null;

        const updateUser = await User.findByIdAndUpdate(userId, {
            $set: updateFields,
        }, {new: true});

        return JSON.parse(JSON.stringify(updateUser));

    } catch (err) {
        console.log(err)
        return null
    }
}

export default editUser;