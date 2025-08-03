/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html", // Vite's entry HTML file
    "./src/**/*.{js,jsx,ts,tsx}", // This tells Tailwind to scan your React files
  ],
  theme: {
    extend: {
      fontFamily: { // Add Inter font
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
