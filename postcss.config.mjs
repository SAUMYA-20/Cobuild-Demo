const config = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#ff6b00',
        'secondary': '#121212',
        'accent': '#ff8c33',
        'dark': '#000',
        'light': '#fff',
        'gray-dark': '#2d2d2d',
        'gray-medium': '#444',
        'gray-light': '#888',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
