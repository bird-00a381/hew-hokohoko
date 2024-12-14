"use client"
import {useState} from "react";
import registerUser from "@/app/utlis/user/registerUser";
import {redirect} from "next/navigation";

export default function Register() {
    const [username, setUsername] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [email, setEmail] = useState<string >("")
    const [responseUserData, setResponseUserData] = useState<{ newUser: string } | null>(null)
    console.log(responseUserData)
    console.log(username, password, email)


    const handleRegister = async () => {
        const response = await registerUser(username, password, email)
        console.log(response)
        setResponseUserData(response)
    }
    if (responseUserData !== null) {
        redirect("/login")
    }
    return (

        <div className="flex justify-center">
            <div className="bg-bg p-10 rounded-[20px] shadow-neumorph">
                <h1 className="mb-5 text-5xl text-center">
                    会員登録
                </h1>

                    <div className="mb-5">
                        <label className="block mb-3 w-[500px] text-text">
                            ユーザー名
                        </label>
                        <input
                            onChange={(e) => {
                                setUsername(e.target.value)
                            }}
                            type="email"
                            placeholder="ユーザー名を入力してください"
                            className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        />
                    </div>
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
                            required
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

                <div className="mt-10 text-center">
                    <button
                        onClick={handleRegister}
                        className="w-full border-0 outline-0 text-base rounded-full p-4 bg-text text-bg font-bold shadow-neumorph focus: transition-all duration-200 ease-in-out cursor-pointer hover:shadow-btn-hover active:shadow-btn-active"
                    >
                        新規会員登録
                    </button>
                </div>
            </div>
        </div>
    )
}
