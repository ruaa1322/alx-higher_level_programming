module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dental: {
          primary: '#0066cc',
          secondary: '#00a8e8',
          accent: '#00d9ff',
          dark: '#003d7a',
          light: '#e6f4ff',
        },
        medical: {
          green: '#10b981',
          blue: '#3b82f6',
          purple: '#8b5cf6',
          red: '#ef4444',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
