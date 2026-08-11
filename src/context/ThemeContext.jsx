import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const ThemeContext = createContext();

export function ThemeContextProvider({ children }) {
  // Default theme is 'dark'
  const [mode, setModeState] = useState(() => {
    return localStorage.getItem('uninet_theme') || 'dark';
  });

  const setMode = (newMode) => {
    setModeState(newMode);
    localStorage.setItem('uninet_theme', newMode);
  };

  const effectiveMode = useMemo(() => {
    if (mode === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return mode;
  }, [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', effectiveMode);
  }, [effectiveMode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: effectiveMode,
          ...(effectiveMode === 'dark'
            ? {
                primary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed', contrastText: '#ffffff' },
                secondary: { main: '#ec4899', light: '#f472b6', dark: '#db2777' },
                background: { default: '#0f1117', paper: '#181b24' },
                text: { primary: '#f3f4f6', secondary: '#9ca3af' },
                divider: 'rgba(255, 255, 255, 0.12)',
                action: { hover: 'rgba(255, 255, 255, 0.08)' },
              }
            : {
                primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5' },
                secondary: { main: '#ec4899' },
                background: { default: '#f8fafc', paper: '#ffffff' },
                text: { primary: '#0f172a', secondary: '#475569' },
                divider: 'rgba(0, 0, 0, 0.12)',
              }),
        },
        typography: {
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        },
        components: {
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: 'none',
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                backgroundImage: 'none',
                borderColor: effectiveMode === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)',
              },
            },
          },
          MuiAppBar: {
            styleOverrides: {
              root: {
                backgroundImage: 'none',
                backgroundColor: effectiveMode === 'dark' ? '#181b24' : '#ffffff',
                color: effectiveMode === 'dark' ? '#f3f4f6' : '#0f172a',
                borderBottom: `1px solid ${effectiveMode === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)'}`,
              },
            },
          },
          MuiDrawer: {
            styleOverrides: {
              paper: {
                backgroundColor: effectiveMode === 'dark' ? '#181b24' : '#ffffff',
                borderColor: effectiveMode === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)',
              },
            },
          },
        },
      }),
    [effectiveMode]
  );

  return (
    <ThemeContext.Provider value={{ mode, setMode, effectiveMode }}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export const useThemeMode = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within ThemeContextProvider');
  }
  return context;
};
