"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import registerUser from "@/app/utlis/user/registerUser"

export default function Register() {
    const [username, setUsername] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [passwordConfirm, setPasswordConfirm] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [usernameError, setUsernameError] = useState<string>("")
    const [emailError, setEmailError] = useState<string>("")
    const [passwordError, setPasswordError] = useState<string>("")
    const [passwordConfirmError, setPasswordConfirmError] = useState<string>("")
    const [responseUserData, setResponseUserData] = useState<{ newUser: string } | null>(null)
    const router = useRouter()

    console.log(responseUserData)
    console.log(username, password, email)

    const validateFields = (): boolean => {
        let valid = true
        if (!username) {
            setUsernameError("ユーザー名を入力してください。")
            valid = false
        } else {
            setUsernameError("")
        }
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
        if (passwordConfirm !== password) {
            setPasswordConfirmError('パスワードが一致しません。');
            valid = false
        } else {
            setPasswordConfirmError('');
        }
        return valid
    }

    const handleRegister = async () => {
        if (!validateFields()) return
        const response = await registerUser(username, password, email, '/images/user_icon.svg', '');
        setResponseUserData(response)
        if (response && response.newUser) {
            router.push("/login")
        }
    }

    return (
        <div className="flex justify-center">
            <div className="bg-bg p-5 md:p-10 rounded-[20px] shadow-neumorph w-full max-w-[500px]">
                <h1 className="mb-8 text-3xl md:text-5xl text-center">会員登録</h1>

                <div className="space-y-6">
                    <div>
                        <label className="block mb-2 text-text">ユーザー名</label>
                        <input
                            onChange={(e) => setUsername(e.target.value)}
                            type="text"
                            placeholder="ユーザー名を入力してください"
                            className="w-full border-0 outline-0 text-base rounded-full p-4 bg-bg shadow-input focus:shadow-input-focus transition-all duration-200 ease-in-out appearance-none"
                        />
                        {usernameError && <span className="text-red-500 text-sm mt-1 block">{usernameError}</span>}
                    </div>

                    <div>
                        <label className="block mb-2 text-text">メールアドレス</label>
                        <input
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
                        {passwordError && <span className="text-red-500 text-sm mt-1 block">{passwordError}</span>}
                    </div>

                    <div>
                        <label className="block mb-2 text-text">パスワード (再入力)</label>
                        <input
                            onChange={(e) => setPasswordConfirm(e.target.value)}
                            type="password"
                            placeholder="パスワードを入力してください"
                            className="w-full border-0 outline-0 text-base rounded-full p-4 bg-bg shadow-input focus:shadow-input-focus transition-all duration-200 ease-in-out appearance-none"
                        />
                        {passwordConfirmError && <span className="text-red-500 text-sm mt-1 block">{passwordConfirmError}</span>}
                    </div>

                    <button
                        onClick={handleRegister}
                        type="button"
                        className="w-full border-0 outline-0 text-base rounded-full p-4 bg-text text-bg font-medium shadow-neumorph transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        新規会員登録
                    </button>
                </div>
            </div>
        </div>
    )
}

