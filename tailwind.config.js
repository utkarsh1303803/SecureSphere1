/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./App.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                darkBackground: '#0a0a0a',
                darkSurface: '#1c1c1e',
                safeGreen: '#34C759',
                scamRed: '#FF3B30',
                scamRedDark: '#8B0000',
                warnYellow: '#FFCC00',
                accentPurple: '#5E5CE6',
            }
        },
    },
    plugins: [],
};