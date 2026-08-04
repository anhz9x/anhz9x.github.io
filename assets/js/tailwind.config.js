tailwind.config ={
      theme: {
        extend: {
          colors: {
            cyber: {
              dark: '#020617',
              panel: '#0f172a',
              surface: '#1e293b',
              primary: '#ef4444',
              accent: '#8b5cf6',
              danger: '#f43f5e',
              success: '#10b981',
            }
          },
          boxShadow: {
            'neon': '0 0 10px rgba(239, 68, 68, 0.5), 0 0 20px rgba(239, 68, 68, 0.3)',
            'neon-accent': '0 0 10px rgba(139, 92, 246, 0.5), 0 0 20px rgba(139, 92, 246, 0.3)',
            'float': '0 10px 30px -10px rgba(0, 0, 0, 0.6)',
          },
          animation: {
            'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            'pop': 'pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          },
          keyframes: {
            pop: {
              '0%': { transform: 'scale(0.9)', opacity: '0' },
              '100%': { transform: 'scale(1)', opacity: '1' },
            }
          }
        }
      }
    };
  
