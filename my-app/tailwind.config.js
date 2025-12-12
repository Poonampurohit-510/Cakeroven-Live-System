/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Custom Brand Colors for a premium feel
        brand: {
          DEFAULT: '#8B0000', // Deep Crimson Red (Elegant, not primary)
          light: '#F5F5DC',   // Cream/Beige for backgrounds
          dark: '#5C0000',    // Darker tone for accents
        },
      },
      fontFamily: {
        // Use the elegant font imported in globals.css
        display: ['Playfair Display', 'serif'], 
        sans: ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};