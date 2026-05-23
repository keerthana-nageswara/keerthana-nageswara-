/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        ink2: '#525252',
        ink3: '#A3A3A3',
        surface: '#FFFFFF',
        canvas: '#FAFAF7',
        line: '#EEEEEC',
        indigo: '#6366F1',
        pink: '#EC4899',
        amber: '#F59E0B',
        green: '#00A86B',
        red: '#DC2626'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif']
      },
      maxWidth: {
        '6xl': '72rem'
      }
    }
  },
  plugins: []
}
