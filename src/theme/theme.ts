export const theme = {
  colors: {
    primary: '#E31E24', // Yip Red (assumed from prompt description "Red and white accents")
    secondary: '#FFFFFF',
    background: '#0F0F10',
    surface: '#1E1E20',
    text: '#FFFFFF',
    textSecondary: '#A0A0A5',
    border: '#2C2C2E',
    error: '#FF453A',
    success: '#32D74B',
    glass: 'rgba(255, 255, 255, 0.05)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 20,
    xl: 30,
  },
  typography: {
    h1: {
      fontSize: 28,
      fontWeight: '700',
    },
    h2: {
      fontSize: 22,
      fontWeight: '600',
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
    },
    caption: {
      fontSize: 12,
      fontWeight: '400',
    },
  }
} as const;

export type AppTheme = typeof theme;
