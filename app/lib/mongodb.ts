import * as mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI!);
        console.log('MongoDB Connected...');
    } catch (error) {
        console.log("エラー");
        console.log(error);
        return Promise.reject(error);
    }
}