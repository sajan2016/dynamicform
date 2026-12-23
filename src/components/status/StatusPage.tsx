import { Box, Container, Paper, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { cardShadowSx, pageBackgroundSx, tintedIconSx } from '../../theme/pageStyles';

interface StatusPageProps {
  code: string;
  title: string;
  description: string;
  icon: ReactNode;
  actions: ReactNode;
}

export function StatusPage({ code, title, description, icon, actions }: StatusPageProps) {
  return (
    <Box
      sx={{
        ...pageBackgroundSx,
        py: { xs: 4, md: 8 },
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            textAlign: 'center',
            ...cardShadowSx,
          }}
        >
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: 2,
              display: 'grid',
              placeItems: 'center',
              mx: 'auto',
              mb: 2.5,
              ...tintedIconSx,
            }}
          >
            {icon}
          </Box>
          <Typography sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '0.12em', mb: 1 }}>
            {code}
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.5rem' }, mb: 1.5 }}>
            {title}
          </Typography>
          <Typography sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.7 }}>{description}</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="center">
            {actions}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
