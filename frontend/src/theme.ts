import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: {
      main: '#2185AA',
      dark: '#186885',
      light: '#4ba3c3',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#2C8C58',
      dark: '#226E45',
      light: '#4ea876',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A365D',
      secondary: '#475569',
    },
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 800, color: '#1A365D' },
    h2: { fontWeight: 800, color: '#1A365D' },
    h3: { fontWeight: 800, color: '#1A365D' },
    h4: { fontWeight: 800, color: '#1A365D' },
    h5: { fontWeight: 700, color: '#1A365D' },
    h6: { fontWeight: 700, color: '#1A365D' },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(33, 133, 170, 0.2)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: '1px solid #E2E8F0',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        fullWidth: true,
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
  },
})

export default theme
