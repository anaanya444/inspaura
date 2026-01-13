export const theme = {
  colors: {
    primary: '#E8C4BC',
    primaryLight: '#F5E6E3',
    primaryDark: '#D4A89F',
    nude: '#F5E6E3',
    blush: '#EED5D2',
    taupe: '#C9ADA7',
    cream: '#FFF8F5',
    sand: '#E6D5D0',
    rose: '#F2D7D5',
    mauve: '#D8C2BD',
    beige: '#F0E5E0',
    white: '#FFFFFF',
    black: '#2D2424',
    gray: {
      50: '#FAF8F7',
      100: '#F5F0EE',
      200: '#E8DDD9',
      300: '#D1C3BD',
      400: '#A89088',
      500: '#7D655D',
      600: '#5A4842',
      700: '#3D322E',
      800: '#2D2424',
      900: '#1A1515'
    },
    text: {
      primary: '#2D2424',
      secondary: '#5A4842',
      tertiary: '#A89088',
      light: '#D1C3BD'
    },
    background: {
      primary: '#FFF8F5',
      secondary: '#F5E6E3',
      tertiary: '#FAF8F7'
    },
    border: {
      light: '#E8DDD9',
      medium: '#D1C3BD',
      dark: '#A89088'
    }
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
    xxxl: '64px'
  },
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '9999px'
  },
  shadows: {
    sm: '0 1px 3px rgba(45, 36, 36, 0.08)',
    md: '0 4px 12px rgba(45, 36, 36, 0.1)',
    lg: '0 8px 24px rgba(45, 36, 36, 0.12)',
    xl: '0 16px 48px rgba(45, 36, 36, 0.15)'
  },
  transitions: {
    fast: '150ms ease-in-out',
    normal: '250ms ease-in-out',
    slow: '350ms ease-in-out'
  },
  fonts: {
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    heading: "'Playfair Display', Georgia, serif"
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1280px',
    ultrawide: '1536px'
  }
}

export type Theme = typeof theme
