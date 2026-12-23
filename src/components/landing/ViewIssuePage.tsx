import { ArrowBackRounded as ArrowBackRoundedIcon } from '@mui/icons-material';
import { Box, Button, Container } from '@mui/material';
import { useAtomValue } from 'jotai';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { paths } from '../../routing/paths';
import { createdIssuesAtom } from '../../store/boardAtoms';
import { pageBackgroundSx } from '../../theme/pageStyles';
import { NotFoundPage } from '../status/NotFoundPage';
import { IssueFormCard } from './IssueFormCard';

export function ViewIssuePage() {
  const { issueId } = useParams();
  const issues = useAtomValue(createdIssuesAtom);
  const issue = issues.find((item) => item.id === issueId);

  if (!issue) {
    return (
      <NotFoundPage
        title="Issue not found"
        description="This issue does not exist or is no longer available in memory."
      />
    );
  }

  return (
    <Box
      sx={{
        ...pageBackgroundSx,
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="md">
        <Button
          startIcon={<ArrowBackRoundedIcon />}
          component={RouterLink}
          to={paths.issues}
          sx={{ mb: 2, px: 0 }}
        >
          Back to issues
        </Button>
        <IssueFormCard issue={issue} />
      </Container>
    </Box>
  );
}
