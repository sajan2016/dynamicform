import type { PaletteMode } from '@mui/material';
import { alpha, createTheme, type Theme, type ThemeOptions } from '@mui/material/styles';

export const appThemeBase: ThemeOptions = {
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '3.25rem',
      lineHeight: 1.05,
      fontWeight: 800,
      letterSpacing: '-0.04em',
    },
    button: {
      textTransform: 'none',
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 12,
          backgroundColor: theme.palette.background.paper,
        }),
      },
    },
  },
};

export function createDynamicIssueFormTheme(mode: PaletteMode) {
  const isDark = mode === 'dark';

  return createTheme({
    ...appThemeBase,
    palette: {
      mode,
      primary: {
        main: isDark ? '#8b7cff' : '#5b4dff',
        dark: '#4338ca',
        light: '#8b7cff',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#7c5cff',
      },
      background: {
        default: isDark ? '#161221' : '#f3eefe',
        paper: isDark ? '#221c33' : '#ffffff',
      },
      ...(isDark
        ? {}
        : {
            text: {
              primary: '#1c1433',
              secondary: '#6d6584',
            },
            divider: '#ebe6f7',
          }),
    },
  });
}

export function accentSurface(theme: Theme) {
  return alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.22 : 0.12);
}

export function mutedSurface(theme: Theme) {
  return alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.12 : 0.06);
}
