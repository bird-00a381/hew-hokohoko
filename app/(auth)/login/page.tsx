"use client"

export default function Login() {

    return (

        <div className="flex justify-center">
            <div className="bg-bg p-10 rounded-[20px] shadow-neumorph">
                <h1 className="mb-5 text-5xl text-center">
                    ログイン
                </h1>

                <form>
                    <div className="mb-5">
                        <label className="block mb-3 w-[500px] text-text">
                            メールアドレス
                        </label>
                        <input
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
                            type="password"
                            placeholder="パスワードを入力してください"
                            className="border-0 outline-0 text-base rounded-full p-4 bg-bg mr-2 shadow-input focus:shadow-input-focus w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        />
                    </div>

                    <p className="text-right mb-5 text-text cursor-pointer underline">
                        ユーザーID・パスワードを忘れた場合
                    </p>

                    <button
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