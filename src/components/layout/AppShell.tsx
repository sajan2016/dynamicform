import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { ConnectionWatcher } from '../../routing/ConnectionWatcher';
import { AppTopBar } from './AppTopBar';

export function AppShell() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <ConnectionWatcher />
      <AppTopBar />
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
