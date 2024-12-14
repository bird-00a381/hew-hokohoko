"use server"

import {connectDB} from "@/app/lib/mongodb";

const listingItem = async () => {
    await connectDB();
}