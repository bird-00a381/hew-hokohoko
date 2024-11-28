import React from 'react';

const Page = () => {
    return (
        <div>
            <div className="completion-container">
                <h1 className="completion-title">アイテム出品完了</h1>
                <div className="completion-message">
                    <p>アイテムの出品が完了しました。</p>
                    <p>あなたのアイテムが誰かの宝物になりますように！</p>
                </div>
                <div className="button-container">
                    <a href="mypage.html" className="neumo-button">マイページへ</a>
                    <a href="index.html" className="neumo-button btn-black">トップページへ</a>
                </div>
            </div>
        </div>
    );
};

export default Page;