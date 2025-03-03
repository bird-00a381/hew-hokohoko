"use client"

import type React from "react"

import {useState} from "react"
import loginUser from "@/app/utlis/user/loginUser"

export default function Login() {
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [emailError, setEmailError] = useState<string>("")
    const [passwordError, setPasswordError] = useState<string>("")
    const [loginError, setLoginError] = useState<string>("")

    const validateFields = (): boolean => {
        let valid = true
        if (!email) {
            setEmailError("メールアドレスを入力してください。")
            valid = false
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError("有効なメールアドレスを入力してください。")
            valid = false
        } else {
            setEmailError("")
        }
        if (!password) {
            setPasswordError("パスワードを入力してください。")
            valid = false
        } else {
            setPasswordError("")
        }
        return valid
    }

    const handleLogin = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        if (!validateFields()) return
        const response = await loginUser(email, password)

        if (response !== null) {
            setLoginError("")
            localStorage.setItem("token", JSON.stringify(response))
            window.location.href = `/`
            // window.alert("ログインしました")
        } else {
            setLoginError("メールアドレス又はパスワードが間違っています。")
        }
    }

    return (
        <div className="flex justify-center">
            <div className="bg-bg p-5 md:p-10 rounded-[20px] shadow-neumorph w-full max-w-[500px]">
                <h1 className="mb-8 text-3xl md:text-5xl text-center">ログイン</h1>
                <form className="space-y-6">
                    <div>
                        <label className="block mb-2 text-text">メールアドレス</label>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="メールアドレスを入力してください"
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
                        {passwordError && <span className="text-red-500 text-sm mt-1 block">{passwordError}</span>}
                        {loginError && <span className="text-red-500 text-sm mt-1 block">{loginError}</span>}
                    </div>

                    <p className="text-right text-text cursor-pointer underline text-sm">ユーザーID・パスワードを忘れた場合</p>

                    <button
                        onClick={handleLogin}
                        type="submit"
                        className="w-full border-0 outline-0 text-base rounded-full p-4 bg-text text-bg font-medium shadow-neumorph transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        ログイン
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-text mb-4">会員登録がまだの方はこちら</p>
                    <button
                        onClick={() => (window.location.href = "/register")}
                        className="w-full border-0 outline-0 text-base rounded-full p-4 bg-bg text-text font-medium shadow-neumorph transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        新規会員登録
                    </button>
                </div>
            </div>
        </div>
    )
}

