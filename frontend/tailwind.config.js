/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                notion: {
                    bg: '#191919',
                    card: '#202020',
                    border: '#2f2f2f',
                    text: '#ffffff',
                    muted: '#9b9b9b',
                    purple: '#a855f7',
                    blue: '#3b82f6',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
