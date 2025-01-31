"use server"

import {connectDB} from "@/app/lib/mongodb";
import {Item} from "@/app/models/Item";

const fetchItems = async () => {
    await connectDB();
    try {
        const items = await Item.find({itemStatus: 'listing'});
        console.log(items);
        return JSON.stringify(items);
    }catch(err) {
        console.log(err);
    }
}

export default fetchItems;