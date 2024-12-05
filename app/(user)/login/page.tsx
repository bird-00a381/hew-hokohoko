"use client"
export default function Login() {

    return (

        <div className="flex justify-center">
            <div className="bg-[#EBECF0] p-10 rounded-[20px] shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC]">
                <p className="mb-5 text-[2.4rem] leading-[2.4rem] text-center">
                    ログイン
                </p>

                <form>
                    <div className="mb-5">
                        <label className="block mb-3 w-[500px] text-[#61677C]">
                            メールアドレス
                        </label>
                        <input
                            type="email"
                            placeholder="メールアドレスを入力してください"
                            className="border-0 outline-0 text-base rounded-[320px] p-4 bg-[#EBECF0] mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block mb-3 text-[#61677C]">
                            パスワード
                        </label>
                        <input
                            type="password"
                            placeholder="パスワードを入力してください"
                            className="border-0 outline-0 text-base rounded-[320px] p-4 bg-[#EBECF0] mr-2 shadow-[inset_2px_2px_5px_#BABECC,_inset_-5px_-5px_10px_#FFFFFF] w-full box-border transition-all duration-200 ease-in-out appearance-none"
                        />
                    </div>

                    <p className="text-right mb-5 text-[#61677C] cursor-pointer underline">
                        ユーザーID・パスワードを忘れた場合
                    </p>

                    <button
                        type="submit"
                        className="w-full border-0 outline-0 text-base rounded-[320px] p-4 bg-[#61677C] text-[#EBECF0] font-bold shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] transition-all duration-200 ease-in-out cursor-pointer hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF]"
                    >
                        ログイン
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-[#61677C]">会員登録がまだの方はこちら</p>
                    <br />
                    <button
                        onClick={() => window.location.href = '/register'}
                        className="w-full border-0 outline-0 text-base rounded-[320px] p-4 bg-[#EBECF0] text-[#61677C] font-bold shadow-[-5px_-5px_20px_#FFFFFF,_5px_5px_20px_#BABECC] transition-all duration-200 ease-in-out cursor-pointer hover:shadow-[-2px_-2px_5px_#FFFFFF,_2px_2px_5px_#BABECC] active:shadow-[inset_1px_1px_2px_#BABECC,_inset_-1px_-1px_2px_#FFFFFF]"
                    >
                        新規会員登録
                    </button>
                </div>
            </div>
        </div>
    )
}