module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0f172a'
        },
        accent: {
          DEFAULT: '#6D28D9'
        }
      },
      backgroundImage: {
        'soft-gradient': 'linear-gradient(90deg, rgba(99,102,241,0.09), rgba(59,130,246,0.06))'
      }
    }
  },
  plugins: []
}