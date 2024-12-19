import * as mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI!);
        console.log('MongoDB 接続完了');
    } catch (error) {
        console.log("MongoDB 接続エラー");
        console.log(error);
        return Promise.reject(error);
    }
}