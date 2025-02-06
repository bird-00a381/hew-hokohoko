'use client'

import Link from 'next/link'
import {useEffect, useState} from "react";
import fetchUser from "@/app/utlis/item/fetchUser";
import {UserType} from "@/app/models/User";

export default function Footer() {

    const [loginUserData, setLoginUserData] = useState<UserType | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token !== undefined || token !== null) {
            console.log("ログインしてない")
        }
        // ログイン中の場合
        if (token) {
            setLoginUserData(JSON.parse(token));

            // ユーザー情報取得処理
            // const fetchUserData = async () => {
            //     const response = await fetchUser(JSON.parse(token!));
            //     if (response !== null) {
            //         setLoginUserData(JSON.parse(response));
            //     }
            // };
            // fetchUserData();
        }
    }, []);

    return (
        <footer className="bg-bg p-5 text-center rounded-full shadow-neumorph w-full max-w-[1200px] mx-auto my-[50px] box-border">
            <div className="mb-5">
                {loginUserData ? (
                    <>
                        <Link href="/" className="text-text no-underline mx-2.5">トップページ</Link>
                        <Link href="/search" className="text-text no-underline mx-2.5">アイテム一覧</Link>
                        <Link href="/listing" className="text-text no-underline mx-2.5">出品</Link>
                        <Link href="/mypage" className="text-text no-underline mx-2.5">マイページ</Link>
                        <Link href="/inquiry" className="text-text no-underline mx-2.5">お問い合わせ</Link>
                    </>
                ) : (
                    <>
                        <Link href="/" className="text-text no-underline mx-2.5">トップページ</Link>
                        <Link href="/register" className="text-text no-underline mx-2.5">会員登録</Link>
                        <Link href="/login" className="text-text no-underline mx-2.5">ログイン</Link>
                        <Link href="/search" className="text-text no-underline mx-2.5">アイテム一覧</Link>
                        <Link href="/mypage" className="text-text no-underline mx-2.5">マイページ</Link>
                        <Link href="/inquiry" className="text-text no-underline mx-2.5">お問い合わせ</Link>
                    </>
                    )}
            </div>
            <div className="text-text text-sm">
                © 2025 ほこほこ All rights reserved.
            </div>
        </footer>
    )
}