"use client"

import {useEffect, useState} from "react";
import {useRouter} from "next/navigation"; // useRouter をインポート
import editUser from "@/app/utlis/user/editUser";
import fetchUser from "@/app/utlis/user/fetchUser";
import {UserType} from "@/app/models/User";

export default function Register() {
    const [loginUserData, setLoginUserData] = useState<UserType | null>(null);
    const [username, setUsername] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [emailError, setEmailError] = useState<string>("")

    const validateFields = (): boolean => {
        let valid = true;

        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError("有効なメールアドレスを入力してください。");
            valid = false;
        } else {
            setEmailError("");
        }
        return valid;
    }

    const router = useRouter(); // useRouter を宣言

    useEffect(() => {
        const token = localStorage.getItem('token');
        // ログイン中の場合
        if (token) {
            // ユーザー情報取得処理
            const fetchUserData = async () => {
                const response = await fetchUser(token);
                if (response !== null) {
                    setLoginUserData(response);
                } else {
                    router.push('/');
                }
            };
            fetchUserData();
        } else {
            router.push('/');
        }
    }, []);

    useEffect(() => {

        if (loginUserData !== null) {
            console.log(loginUserData);
            setUsername(loginUserData.username);
            setEmail(loginUserData.email);
        }
    }, [loginUserData]);

    const handleEdit = async (e: React.MouseEvent) => {
        e.preventDefault();
        if (!validateFields()) return;
        if (loginUserData === null) return;

        const user = await editUser(loginUserData._id.toString(), username, email, password);
        if (user !== null) {
            router.push("/mypage"); // 成功時にログインページヘ遷移
        }
    }

    return (

        <div className="flex justify-center">
            <div className="bg-bg p-10 rounded-[20px] shadow-neumorph">
                <h1 className="mb-5 text-5xl text-center">
                    ユーザー情報変更
                </h1>

                <div className="mb-5">
                    <label className="block mb-3 w-[500px] text-text">
                        ユーザー名
                    </label>
                    <input
                        value={username}
                        onChange={(e) => {
                            setUsername(e.target.value)
                        }}
                        type="text"
                        placeholder="ユーザー名を入力してください"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"
                    />
                </div>
                <div className="mb-5">
                    <label className="block mb-3 w-[500px] text-text">
                        メールアドレス
                    </label>
                    <input
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                        type="email"
                        placeholder="メールアドレスを入力してください"
                        required
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"
                    />
                    {emailError && (
                        <div className="text-red-500 text-sm">{emailError}</div>
                    )}
                </div>

                <div className="mb-5">
                    <label className="block mb-3 text-text">
                        パスワード
                    </label>
                    <input
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }}

                        type="password"
                        placeholder="パスワードを入力してください"
                        className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"
                    />
                </div>

                <div className="mt-10 text-center">
                    <button
                        onClick={handleEdit}
                        className="w-full border-0 outline-0 text-base rounded-full p-4 bg-text text-bg font-bold shadow-neumorph focus: transition-all duration-200 ease-in-out cursor-pointer focus:shadow-btn-hover hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        変更を保存する
                    </button>
                </div>
            </div>
        </div>
    )
}
