import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';

interface AppHeaderProps {
  onNewCard: () => void;
}

export function AppHeader({ onNewCard }: AppHeaderProps) {
  return (
    <AppBar position="sticky" color="primary">
      <Toolbar sx={{ gap: 2, px: { xs: 2, sm: 3 } }}>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="h6" component="h1" noWrap>
            Dynamic Issue Form
          </Typography>
          <Typography variant="caption" sx={{ display: { xs: 'none', sm: 'block' } }}>
            Schema-driven cards with in-memory state
          </Typography>
        </Box>
        <Button color="inherit" variant="outlined" onClick={onNewCard}>
          New card
        </Button>
      </Toolbar>
    </AppBar>
  );
}
