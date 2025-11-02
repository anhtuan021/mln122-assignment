/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(0, 100%, 30%)",
        secondary: "hsl(45, 100%, 55%)",
        muted: "hsl(10, 30%, 75%)",
        "muted-foreground": "hsl(0, 0%, 40%)",
      },
    },
  },
  plugins: [],
};
