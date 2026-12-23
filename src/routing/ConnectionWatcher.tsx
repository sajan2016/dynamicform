import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { paths } from './paths';

export function ConnectionWatcher() {
  const isOnline = useOnlineStatus();
  const location = useLocation();
  const navigate = useNavigate();
  const lastOnlinePath = useRef<string>(paths.home);

  useEffect(() => {
    if (isOnline && location.pathname !== paths.offline) {
      lastOnlinePath.current = `${location.pathname}${location.search}${location.hash}`;
    }
  }, [isOnline, location.hash, location.pathname, location.search]);

  useEffect(() => {
    if (!isOnline && location.pathname !== paths.offline) {
      navigate(paths.offline, {
        replace: true,
        state: { from: `${location.pathname}${location.search}${location.hash}` },
      });
      return;
    }

    const redirectedFrom =
      typeof location.state === 'object' &&
      location.state !== null &&
      'from' in location.state &&
      typeof location.state.from === 'string'
        ? location.state.from
        : null;

    if (isOnline && location.pathname === paths.offline && redirectedFrom) {
      navigate(redirectedFrom === paths.offline ? lastOnlinePath.current : redirectedFrom, {
        replace: true,
      });
    }
  }, [isOnline, location.hash, location.pathname, location.search, location.state, navigate]);

  return null;
}
