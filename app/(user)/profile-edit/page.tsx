"use client"

import {useEffect, useState} from "react";
import {useRouter} from "next/navigation"; // useRouter をインポート
import editUser from "@/app/utlis/user/editUser";
import fetchUser from "@/app/utlis/user/fetchUser";
import {UserType} from "@/app/models/User";
import ImageUploader from "@/app/components/user/ImageUploader";
import BackButton from "@/app/components/BackButton";

export default function Register() {
    const [loginUserData, setLoginUserData] = useState<UserType | null>(null);
    const [username, setUsername] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [emailError, setEmailError] = useState<string>("")
    const [icon, setIcon] = useState<string>("")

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
    }, [router]); // 初回のみ実行

    useEffect(() => {

        if (loginUserData !== null) {
            console.log(loginUserData);
            setUsername(loginUserData.username);
            setEmail(loginUserData.email);
            setIcon(loginUserData.icon);
        }
    }, [loginUserData]);

    const handleEdit = async (e: React.MouseEvent) => {
        e.preventDefault();
        if (!validateFields()) return;
        if (loginUserData === null) return;

        const user = await editUser(loginUserData._id.toString(), username, email, password, icon);
        if (user !== null) {
            window.alert("プロフィールを編集しました");
            router.push("/mypage"); // 成功時にログインページヘ遷移
        }
    }

    return (
        <div className="flex justify-center">
            <div className="bg-bg p-5 md:p-10 rounded-[20px] shadow-neumorph w-full max-w-[500px]">
                <h1 className="mb-8 text-3xl md:text-5xl text-center">
                    プロフィール編集
                </h1>

                <div className="space-y-6">
                    <div>
                        <label className="block mb-2 text-text">ユーザー名</label>
                        <input
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            type="text"
                            placeholder="ユーザー名を入力してください"
                            className="w-full border-0 outline-0 text-base rounded-full p-4 bg-bg shadow-input focus:shadow-input-focus transition-all duration-200 ease-in-out appearance-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-text">メールアドレス</label>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="メールアドレスを入力してください"
                            required
                            className="w-full border-0 outline-0 text-base rounded-full p-4 bg-bg shadow-input focus:shadow-input-focus transition-all duration-200 ease-in-out appearance-none"
                        />
                        {emailError && <span className="text-red-500 text-sm mt-1 block">{emailError}</span>}
                    </div>

                    <div>
                        <label className="block mb-2 text-text">パスワード</label>
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            placeholder="パスワードを入力してください"
                            className="w-full border-0 outline-0 text-base rounded-full p-4 bg-bg shadow-input focus:shadow-input-focus transition-all duration-200 ease-in-out appearance-none"
                        />
                    </div>

                    <label className="block mb-2 text-text">ユーザーアイコン</label>
                    <ImageUploader
                        value={icon}
                        onChange={(newIcon) => setIcon(newIcon)}
                        onRemove={() => setIcon('')}
                    />

                    <div className="mt-10 text-center">
                        <button
                            onClick={handleEdit}
                            type="button"
                            className="w-full border-0 outline-0 text-base rounded-full p-4 bg-text text-bg font-medium shadow-neumorph transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                        >
                            変更を保存する
                        </button>
                    </div>
                </div>

            </div>
            <BackButton/>
        </div>
    )
}
