"use client"

import {useState} from "react";
import loginUser from "@/app/utlis/user/loginUser";
import jwt from "jsonwebtoken";
// import {redirect} from "next/navigation";

export default function Login() {
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [responseLoginUserData, setResponseLoginUserData] = useState<{ loginUser: string | null } | null>(null)
    console.log(responseLoginUserData)
    console.log(email, password, responseLoginUserData)
    const handleLogin = async (e) => {
        e.preventDefault()
        const response = await loginUser(email)
        if (response) {
            console.log(response)
            // オプショナルチェーン　→　nullの可能性がある場合に型エラーを回避するため
            if (response?.loginUser !== null) {
                // JSON.stringifyでキーをloginUserとして文字型変形→JSON.parseでloginUserを省略？？？
                const responseParse = JSON.parse(response.loginUser)
                setResponseLoginUserData(responseParse)
                // localStorage.setItem('token', responseLoginUserData?.encode)
            }
        }
    }
    if (responseLoginUserData !== null) {
        localStorage.setItem("token",responseLoginUserData)
        window.location.href = '/'
    }
    return (

        <div className="flex justify-center">
            <div className="bg-bg p-10 rounded-[20px] shadow-neumorph">
                <h1 className="mb-5 text-5xl text-center">
                    ログイン
                </h1>
                <p>
                    ユーザー名 : {responseLoginUserData?.username}
                </p>
                <p>
                    メールアドレス: {responseLoginUserData?.email}
                </p>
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

                    <p className="text-right mb-5 text-text cursor-pointer underline">
                        ユーザーID・パスワードを忘れた場合
                    </p>

                    <button
                        onClick={handleLogin}
                        type="submit"
                        className="w-full border-0 outline-0 text-base rounded-full p-4 bg-text text-bg font-bold shadow-neumorph transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        ログイン
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-text">会員登録がまだの方はこちら</p>
                    <br/>
                    <button
                        onClick={() => window.location.href = '/register'}
                        className="w-full border-0 outline-0 text-base rounded-full p-4 bg-bg text-text font-bold shadow-neumorph focus: transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        新規会員登録
                    </button>
                </div>
            </div>
        </div>
    )
}