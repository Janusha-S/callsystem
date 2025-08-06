module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{html,js,jsx,ts,tsx}',
    './index.html',
  ],
  theme: {
    extend: {

      fontFamily: {
        sans: ['Roboto', 'system-ui', 'sans-serif'],

      },
      animation: {
        'scroll-x': 'scrollX 60s linear infinite',
      },
      keyframes: {
        scrollX: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
