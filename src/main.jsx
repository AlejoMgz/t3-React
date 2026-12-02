import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import { registerSW } from 'virtual:pwa-register'
import '@fontsource-variable/inter'
import '@fontsource/barlow-condensed/500.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'
import '@fontsource/barlow-condensed/800.css'
import App from './App.jsx'
import { AuthProvider } from './shared/context/AuthContext.jsx'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#ff5a1f',
      light: '#ff8a50',
      dark: '#c43a08',
      contrastText: '#0b0b0c',
    },
    secondary: {
      main: '#ffb020',
      light: '#ffc95c',
      dark: '#c47c00',
      contrastText: '#0b0b0c',
    },
    background: {
      default: '#0a0a0b',
      paper: '#121214',
    },
    text: {
      primary: '#f5f3ef',
      secondary: '#a6a29b',
      disabled: '#6d6a65',
    },
    divider: 'rgba(255, 255, 255, 0.085)',
    success: { main: '#36d399', contrastText: '#05281c' },
    warning: { main: '#ffb020', contrastText: '#2a1a00' },
    error: { main: '#ff5d5d' },
    info: { main: '#3fb6ff' },
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: '"Inter Variable", "Inter", "Segoe UI", system-ui, sans-serif',
    h1: {
      fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif',
      fontWeight: 800,
      letterSpacing: '-0.01em',
      lineHeight: 0.95,
      textTransform: 'uppercase',
    },
    h2: {
      fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif',
      fontWeight: 800,
      letterSpacing: '0.005em',
      lineHeight: 1,
    },
    h3: {
      fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif',
      fontWeight: 800,
      letterSpacing: '0.01em',
    },
    h4: {
      fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif',
      fontWeight: 800,
      letterSpacing: '0.01em',
    },
    h5: {
      fontWeight: 750,
      letterSpacing: '-0.015em',
    },
    h6: {
      fontWeight: 750,
      letterSpacing: '-0.01em',
    },
    subtitle1: { fontWeight: 600 },
    button: {
      fontWeight: 700,
      textTransform: 'none',
      letterSpacing: '0.005em',
    },
    overline: {
      fontWeight: 800,
      letterSpacing: '0.16em',
      lineHeight: 1.4,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: {
          minWidth: 320,
          overflowX: 'hidden',
          backgroundColor: '#0a0a0b',
          backgroundImage:
            'radial-gradient(ellipse at 50% -20%, rgba(255,90,31,0.055), transparent 55%)',
          backgroundAttachment: 'fixed',
        },
        '*, *::before, *::after': { boxSizing: 'border-box' },
        '::selection': { backgroundColor: '#ff5a1f', color: '#0b0b0c' },
        '*::-webkit-scrollbar': { width: 10, height: 10 },
        '*::-webkit-scrollbar-track': { backgroundColor: '#0a0a0b' },
        '*::-webkit-scrollbar-thumb': {
          backgroundColor: '#2a2a2e',
          borderRadius: 8,
          border: '2px solid #0a0a0b',
        },
        '*::-webkit-scrollbar-thumb:hover': { backgroundColor: '#3a3a40' },
        img: { maxWidth: '100%' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          minHeight: 44,
          paddingInline: 22,
          '&.MuiButton-sizeSmall': { minHeight: 34, paddingInline: 14 },
        },
        containedPrimary: {
          boxShadow: '0 10px 26px rgba(255, 90, 31, 0.22)',
          '&:hover': { boxShadow: '0 12px 30px rgba(255, 90, 31, 0.32)' },
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid rgba(255,255,255,0.075)',
          backgroundColor: '#121214',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
        outlined: { borderColor: 'rgba(255,255,255,0.16)' },
        filled: { backgroundColor: 'rgba(255,255,255,0.08)' },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { backgroundImage: 'none', border: '1px solid rgba(255,255,255,0.08)' },
      },
    },
    MuiTooltip: {
      defaultProps: { arrow: true },
      styleOverrides: {
        tooltip: {
          backgroundColor: '#242428',
          border: '1px solid rgba(255,255,255,0.08)',
          fontSize: '0.75rem',
          fontWeight: 500,
        },
        arrow: { color: '#242428' },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: 'rgba(255,255,255,0.065)' },
        head: { color: '#a6a29b', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em' },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 99, height: 8, backgroundColor: 'rgba(255,255,255,0.06)' },
        bar: { borderRadius: 99 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255,255,255,0.28)',
          },
        },
        notchedOutline: { borderColor: 'rgba(255,255,255,0.13)' },
      },
    },
  },
})

registerSW({ immediate: true })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
)
