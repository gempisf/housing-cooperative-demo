/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Dark green brand scale. 900/950 are the signature "forest" tones.
        brand: {
          50: '#F2F8F5',
          100: '#DDEDE5',
          200: '#BBDBCB',
          300: '#8EC1A8',
          400: '#5FA284',
          500: '#3F8467',
          600: '#2E6A51',
          700: '#235541',
          800: '#17402F',
          900: '#0F3123',
          950: '#0A2219',
        },
        // Light gray scale used for page sections and borders.
        mist: {
          50: '#F7F8F7',
          100: '#F0F2F1',
          200: '#E4E8E6',
          300: '#D2D8D5',
        },
        ink: '#18261F',
        muted: '#566860',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'Cairo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: [ '"IBM Plex Sans Arabic"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {lg:'5px',xl:'6px','2xl':'8px'},
    },
  },
  plugins: [],
};
