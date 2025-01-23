"use server"

import { connectDB } from "@/app/lib/mongodb";
import { User } from "@/app/models/User";
import jwt from 'jsonwebtoken';

const loginUser = async (email: string, password: string): Promise<{ loginUser: string } | null> => {
    // データベースに接続
    await connectDB();

    try {
        // emailが一致するユーザーを検索 (asは型定義)
        const loginUser = await User.findOne({ email: email }) as { email: string, _id: string, password: string } | null;

        // ユーザーが見つからない場合
        if (!loginUser) {
            console.log("メールアドレスが違います。");
            return null;
        }

        // パスワードが一致するか確認
        if (loginUser.password !== password) {
            console.log("パスワードが違います。");
            return null;
        }

        console.log("メールアドレスおよびパスワード認証完了。");

        const jwtKey = process.env.JWT_KEY;
        if (!jwtKey) {
            console.error("JWT_KEYが設定されていません");
            return null;
        }

        // JWTの生成 (emailとidの値を渡す）
        const token = jwt.sign({
            _id: loginUser._id.toString(),
            email: email
        }, jwtKey, { expiresIn: "1h" }); // 1時間の有効期限

        console.log(token);

        // オブジェクトとして渡せないため、文字列変換し返す
        return { loginUser: JSON.stringify(token) };

    } catch (err) {
        console.error("エラーが発生しました:", err);
        return null;
    }
};

export default loginUser;
