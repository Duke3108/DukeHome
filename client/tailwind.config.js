/* eslint-disable no-undef */
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./index.html"
    ],
    theme: {
        extend: {
            color: {

            },
            keyframes: {
                "scale-up-center": {
                    from: {
                        "-webkit-transform": "scale(1);",
                        transform: "scale(1);",
                    },
                    to: {
                        "-webkit-transform": "scale(1.3);",
                        transform: "scale(1.3);",
                    }
                }
            },
            animation: {
                "scale-up-center": "scale-up-center 0.4s cubic-bezier(0.390, 0.575, 0.565, 1.000) both;"
            }
        },
    },
    plugins: [require("tailwindcss-animate")],
    mode: "jit"
}
