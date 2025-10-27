/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1a1b23',
        'secondary': '#2a2d3a',
        'accent-blue': '#00D4FF',
        'accent-purple': '#8B5CF6',
        'success': '#10B981',
        'warning': '#F59E0B',
        'error': '#EF4444',
        'text-primary': '#F9FAFB',
        'text-secondary': '#9CA3AF',
      },
    },
  },
  plugins: [],
}
