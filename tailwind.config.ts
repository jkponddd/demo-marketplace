import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#3c8dbc",
                success: "#00a65a",
                warning: "#f39c12",
                danger: "#dd4b39",
                default: "#d2d6de",
            },
            fontFamily: {
                prompt: ["var(--font-prompt)"],
            },
        },
    },
    plugins: [],
};

export default config;
