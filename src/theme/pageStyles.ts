import { alpha, type Theme } from '@mui/material/styles';

export const pageBackgroundSx = {
  flex: 1,
  bgcolor: 'background.default',
  backgroundImage: (theme: Theme) =>
    `radial-gradient(circle at top left, ${alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.24 : 0.16)} 0%, ${theme.palette.background.default} 46%, ${theme.palette.background.default} 100%)`,
};

export const tintedIconSx = {
  bgcolor: (theme: Theme) => alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.22 : 0.12),
  color: 'primary.main',
};

export const cardShadowSx = {
  boxShadow: (theme: Theme) =>
    theme.palette.mode === 'dark'
      ? '0 24px 60px rgba(0, 0, 0, 0.35)'
      : `0 24px 60px ${alpha(theme.palette.primary.main, 0.12)}`,
};
