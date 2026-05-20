export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        amoled: '#07090e',
        night: '#0b0e14',
        glass: '#121620',
        ghost: '#94a3b8',
        neonGold: '#c89b3c',
        neonTurquoise: '#00ffcc',
        neonRed: '#ff4655'
      },
      boxShadow: {
        neonGold: '0 0 30px rgba(200, 155, 60, 0.22)',
        neonTurquoise: '0 0 30px rgba(0, 255, 204, 0.22)',
        neonRed: '0 0 30px rgba(255, 70, 85, 0.22)',
        panel: '0 28px 80px rgba(0, 0, 0, 0.45)'
      }
    }
  },
  plugins: []
};
