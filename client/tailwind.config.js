export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  safelist: [
    "bg-blue-500",
    "bg-purple-500",

    "bg-blue-500/10",
    "bg-purple-500/10",

    "border-blue-500/20",
    "border-purple-500/20",

    "border-blue-400/20",
    "border-purple-400/20",

    "text-blue-300",
    "text-purple-300",

    "bg-blue-500/20",
    "bg-purple-500/20",
  ],

  theme: {
    extend: {},
  },

  plugins: [],
}