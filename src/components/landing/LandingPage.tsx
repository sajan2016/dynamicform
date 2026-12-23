import { Box, Container } from '@mui/material';
import { pageBackgroundSx } from '../../theme/pageStyles';
import { IssueFormCard } from './IssueFormCard';

export function LandingPage() {
  return (
    <Box
      sx={{
        ...pageBackgroundSx,
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="md">
        <IssueFormCard />
      </Container>
    </Box>
  );
}
