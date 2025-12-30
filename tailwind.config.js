/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#ffffff',
                text: {
                    DEFAULT: '#1D1D1F',
                    light: '#86868B',
                },
                primary: {
                    DEFAULT: '#7B2D3C', // Maroon/Wine Red
                    hover: '#601F2E',
                    light: '#FDF2F4', // Light pink tint
                },
                secondary: {
                    DEFAULT: '#5A9FD4', // Bright Sky Blue
                    hover: '#4A8FC4',
                },
                accent: {
                    DEFAULT: '#1D1D1F', // Black for buttons
                    hover: '#333333',
                },
                hero: {
                    gradient: {
                        start: '#A0C4FF', // Sky blue
                        end: '#ffffff',
                    },
                },
                section: {
                    beige: '#FDFCF8',
                    lightBlue: '#F0F4F8',
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
