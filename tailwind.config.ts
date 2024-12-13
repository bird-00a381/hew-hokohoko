import type {Config} from "tailwindcss";

export default {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: "#EBECF0", // 既存
                text: "#61677C", // 追加
                // foreground: "var(--foreground)", // 既存
                // shadow: { // 追加
                //   light: "#FFFFFF",
                //   dark: "#BABECC",
                // },
            },
            boxShadow: { // 追加
                'neumorph': "-5px -5px 20px #FFFFFF, 5px 5px 20px #BABECC",
                'input': "inset 2px 2px 5px #BABECC, inset -5px -5px 10px #FFFFFF",
                'input-focus': "inset 1px 1px 2px #BABECC, inset -1px -1px 2px #FFFFFF",
                'btn': "-5px -5px 20px #FFFFFF, 5px 5px 20px #BABECC", // ボタン
                'btn-hover': "-2px -2px 5px #FFFFFF, 2px 2px 5px #BABECC", // ホバー時
                'btn-active': "inset 1px 1px 2px #BABECC, inset -1px -1px 2px #FFFFFF", // クリック時
            },
        },
    },
    plugins: [],
} satisfies Config;
