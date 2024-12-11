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
                'neumorph-inset': "inset 2px 2px 5px #BABECC, inset -5px -5px 10px #FFFFFF",
            },
        },
    },
    plugins: [],
} satisfies Config;
