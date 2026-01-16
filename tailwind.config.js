/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // make sure this matches your project files
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")], // <--- add this
}
