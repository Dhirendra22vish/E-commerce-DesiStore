import type { Config } from "tailwindcss";

export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#FF9933", // Saffron
                    foreground: "#FFFFFF",
                },
                secondary: {
                    DEFAULT: "#138808", // India Green
                    foreground: "#FFFFFF",
                },
                accent: {
                    DEFAULT: "#000080", // Navy Blue (Chakra)
                    foreground: "#FFFFFF",
                },
                muted: {
                    DEFAULT: "#f3f4f6",
                    foreground: "#6b7280",
                },
                card: {
                    DEFAULT: "#ffffff",
                    foreground: "#000000",
                },
            },
            fontFamily: {
                sans: ["var(--font-geist-sans)", "sans-serif"],
                mono: ["var(--font-geist-mono)", "monospace"],
            },
        },
    },
    plugins: [],
} satisfies Config;
