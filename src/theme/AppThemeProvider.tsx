import { CssBaseline, ThemeProvider } from '@mui/material';
import { useAtomValue } from 'jotai';
import { useMemo, type ReactNode } from 'react';
import { themeSelectionAtom } from '../store/boardAtoms';
import { getAppTheme } from './themes';

interface AppThemeProviderProps {
  children: ReactNode;
}

export function AppThemeProvider({ children }: AppThemeProviderProps) {
  const selection = useAtomValue(themeSelectionAtom);
  const theme = useMemo(() => getAppTheme(selection), [selection]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
