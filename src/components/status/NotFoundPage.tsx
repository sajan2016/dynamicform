import { SearchOffRounded as SearchOffRoundedIcon } from '@mui/icons-material';
import { Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { paths } from '../../routing/paths';
import { StatusPage } from './StatusPage';

interface NotFoundPageProps {
  title?: string;
  description?: string;
}

export function NotFoundPage({
  title = 'Page not found',
  description = 'The page you are looking for does not exist or may have been moved.',
}: NotFoundPageProps) {
  return (
    <StatusPage
      code="404"
      title={title}
      description={description}
      icon={<SearchOffRoundedIcon fontSize="large" />}
      actions={
        <>
          <Button component={RouterLink} to={paths.home} variant="contained" sx={{ minWidth: 140 }}>
            Back to home
          </Button>
          <Button component={RouterLink} to={paths.issues} variant="outlined" sx={{ minWidth: 140 }}>
            View issues
          </Button>
        </>
      }
    />
  );
}
