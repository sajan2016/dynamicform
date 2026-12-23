import { AppBar, Box, Button, Stack, Toolbar, Typography } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { paths } from '../../routing/paths';
import { ThemeSwitcher } from './ThemeSwitcher';

const navItems = [
  { label: 'Home', to: paths.home },
  { label: 'Issues', to: paths.issues },
  { label: 'Create Issue', to: paths.createIssue },
];

export function AppTopBar() {
  const location = useLocation();

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Toolbar
        sx={{
          gap: { xs: 1, sm: 2 },
          px: { xs: 1.5, sm: 3 },
          py: { xs: 1, sm: 0 },
          minHeight: { xs: 64, sm: 72 },
          overflow: 'visible',
          flexWrap: 'wrap',
        }}
      >
        <Box
          component={RouterLink}
          to={paths.home}
          sx={{
            flexGrow: 1,
            minWidth: 0,
            textDecoration: 'none',
            color: 'inherit',
            order: 1,
          }}
        >
          <Typography variant="h6" component="p" noWrap sx={{ fontWeight: 800 }}>
            Dynamic Issue Form Demo
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
            Schema-driven cards with in-memory state
          </Typography>
        </Box>
        <Box sx={{ ml: { xs: 'auto', md: 0 }, flexShrink: 0, order: { xs: 2, md: 3 } }}>
          <ThemeSwitcher />
        </Box>
        <Stack
          direction="row"
          spacing={0.5}
          sx={{
            display: 'flex',
            alignItems: 'center',
            order: { xs: 3, md: 2 },
            width: { xs: '100%', md: 'auto' },
            justifyContent: { xs: 'flex-start', md: 'flex-end' },
          }}
        >
          {navItems.map((item) => {
            const isActive =
              item.to === paths.home
                ? location.pathname === paths.home
                : item.to === paths.issues
                  ? location.pathname === paths.issues ||
                    (location.pathname.startsWith(`${paths.issues}/`) &&
                      location.pathname !== paths.createIssue)
                  : location.pathname === item.to;

            return (
              <Button
                key={item.to}
                component={RouterLink}
                to={item.to}
                color={isActive ? 'primary' : 'inherit'}
                sx={{ fontWeight: isActive ? 800 : 600, px: { xs: 1, sm: 1.5 } }}
              >
                {item.label}
              </Button>
            );
          })}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
