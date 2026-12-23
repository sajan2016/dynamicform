import { WifiOffRounded as WifiOffRoundedIcon } from '@mui/icons-material';
import { Button } from '@mui/material';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { paths } from '../../routing/paths';
import { StatusPage } from './StatusPage';

export function OfflinePage() {
  const isOnline = useOnlineStatus();
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo =
    typeof location.state === 'object' &&
    location.state !== null &&
    'from' in location.state &&
    typeof location.state.from === 'string'
      ? location.state.from
      : paths.home;

  const handleRetry = () => {
    if (navigator.onLine) {
      navigate(returnTo, { replace: true });
      return;
    }
    window.location.reload();
  };

  return (
    <StatusPage
      code={isOnline ? 'ONLINE' : 'OFFLINE'}
      title={isOnline ? 'You are online' : 'You are offline'}
      description={
        isOnline
          ? 'Your connection is available. You can continue using the app.'
          : 'Check your internet connection, then try again. This page stays available until you reconnect.'
      }
      icon={<WifiOffRoundedIcon fontSize="large" />}
      actions={
        <>
          <Button variant="contained" onClick={handleRetry} sx={{ minWidth: 140 }}>
            {isOnline ? 'Continue' : 'Try again'}
          </Button>
          <Button component={RouterLink} to={paths.home} variant="outlined" sx={{ minWidth: 140 }}>
            Back to home
          </Button>
        </>
      }
    />
  );
}
