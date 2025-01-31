"use client"

import {useState} from "react";
import {useRouter} from "next/navigation";
import loginUser from "@/app/utlis/user/loginUser";
// import jwt from "jsonwebtoken";
// import {redirect} from "next/navigation";

export default function Login() {
    // useRouter を宣言
    const router = useRouter();
    const [email, setEmail] = useState<string>(""); // emailの代入
    const [password, setPassword] = useState<string>(""); // passwordの代入
    const [emailError, setEmailError] = useState<string>(""); // emailのエラーの代入
    const [passwordError, setPasswordError] = useState<string>(""); // passwordのエラーの代入
    // ログインユーザーの代入
    const [responseLoginUserData, setResponseLoginUserData] = useState<{ loginUser: string | null } | null>(null);
    console.log(responseLoginUserData);
    console.log(email, password, responseLoginUserData);

    // 入力チェック
    const validateFields = (): boolean => {
        let valid = true;
        if (!email) {
            setEmailError("メールアドレスを入力してください。");
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError("有効なメールアドレスを入力してください。");
            valid = false;
        } else {
            setEmailError("");
        }
        if (!password) {
            setPasswordError("パスワードを入力してください。");
            valid = false;
        } else {
            setPasswordError("");
        }
        return valid;
    }

    // ログイン
    const handleLogin = async (e: React.MouseEvent<HTMLButtonElement>) => {
        // フォーム送信を防ぐ
        e.preventDefault();
        // 入力チェック
        if (!validateFields()) return;
        // ログインユーザーを取得
        const response = await loginUser(email, password);

        if (response) {
            console.log(response);
            // オプショナルチェーン　→　nullの可能性がある場合に型エラーを回避するため
            if (response.loginUser !== null) {
                // JSON.stringifyでキーをloginUserとして文字型変形→JSON.parseでloginUserを省略？？？
                const responseParse = JSON.parse(response.loginUser);
                setResponseLoginUserData(responseParse);
                // localStorage.setItem('token', responseLoginUserData?.encode)
            }
        }
    }

    if (responseLoginUserData !== null) {
        localStorage.setItem("token", JSON.stringify(responseLoginUserData));
        router.push("/"); // 成功時にトップページヘ遷移
    }

    return (

        <div className="flex justify-center">
            <div className="bg-bg p-10 rounded-[20px] shadow-neumorph">
                <h1 className="mb-5 text-5xl text-center">
                    ログイン
                </h1>
                {/*<p>*/}
                {/*    ユーザー名 : {responseLoginUserData?.username}*/}
                {/*</p>*/}
                {/*<p>*/}
                {/*    メールアドレス: {responseLoginUserData?.email}*/}
                {/*</p>*/}
                <form>
                    <div className="mb-5">
                        <label className="block mb-3 w-[500px] text-text">
                            メールアドレス
                        </label>
                        <input
                            onChange={(e) => {
                                setEmail(e.target.value)
                            }}
                            type="email"
                            placeholder="メールアドレスを入力してください"
                            className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        />
                        {emailError && (
                            <span className="text-red-500 text-sm">{emailError}</span>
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
                        {passwordError && (
                            <span className="text-red-500 text-sm">{passwordError}</span>
                        )}
                    </div>

                    <p className="text-right mb-5 text-text cursor-pointer underline">
                        ユーザーID・パスワードを忘れた場合
                    </p>

                    <button
                        onClick={handleLogin}
                        type="submit"
                        className="w-full border-0 outline-0 text-base rounded-full p-4 bg-text text-bg font-bold shadow-neumorph transition-all duration-200 ease-in-out cursor-pointer focus:shadow-btn-hover hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        ログイン
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-text">会員登録がまだの方はこちら</p>
                    <br/>
                    <button
                        onClick={() => window.location.href = '/register'}
                        className="w-full border-0 outline-0 text-base rounded-full p-4 bg-bg text-text font-bold shadow-neumorph focus: transition-all duration-200 ease-in-out cursor-pointer focus:shadow-btn-hover hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        新規会員登録
                    </button>
                </div>
            </div>
        </div>
    )
}