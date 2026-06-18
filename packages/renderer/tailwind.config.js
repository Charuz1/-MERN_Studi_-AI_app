/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f111a', 
        foreground: '#e2e8f0',
        panel: '#1e2130',
        panelHover: '#2a2e42',
        sidebar: '#161925',
        activityBar: '#0b0d14',
        accent: '#6366f1',
        accentGlow: 'rgba(99, 102, 241, 0.5)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 15px var(--tw-shadow-color)',
      }
    },
  },
  plugins: [],
}
