import {
  AddRounded as AddRoundedIcon,
  ListAltRounded as ListAltRoundedIcon,
} from '@mui/icons-material';
import { Box, Button, Container, Paper, Stack, Typography } from '@mui/material';
import { useAtomValue } from 'jotai';
import { Link as RouterLink } from 'react-router-dom';
import { paths } from '../../routing/paths';
import { createdIssuesAtom } from '../../store/boardAtoms';
import { cardShadowSx, pageBackgroundSx, tintedIconSx } from '../../theme/pageStyles';
import { LandingIntro } from './LandingIntro';

export function HomePage() {
  const issues = useAtomValue(createdIssuesAtom);

  return (
    <Box
      sx={{
        ...pageBackgroundSx,
        py: { xs: 3, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 3, md: 4 },
            alignItems: 'stretch',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(260px, 0.9fr) minmax(0, 1.1fr)' },
          }}
        >
          <LandingIntro />
          <Stack spacing={2} justifyContent="center">
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 4,
                ...cardShadowSx,
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  display: 'grid',
                  placeItems: 'center',
                  ...tintedIconSx,
                  mb: 2,
                }}
              >
                <AddRoundedIcon />
              </Box>
              <Typography sx={{ fontWeight: 800, fontSize: 22, mb: 1 }}>Create Issue</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 3 }}>
                Open the dynamic form and create a Bug, Task, or Story from a JSON schema.
              </Typography>
              <Button fullWidth variant="contained" component={RouterLink} to={paths.createIssue}>
                Create Issue
              </Button>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 4,
                ...cardShadowSx,
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  display: 'grid',
                  placeItems: 'center',
                  ...tintedIconSx,
                  mb: 2,
                }}
              >
                <ListAltRoundedIcon />
              </Box>
              <Typography sx={{ fontWeight: 800, fontSize: 22, mb: 1 }}>View Existing Issues</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 3 }}>
                Browse {issues.length} {issues.length === 1 ? 'issue' : 'issues'} currently stored in Jotai.
              </Typography>
              <Button fullWidth variant="outlined" component={RouterLink} to={paths.issues}>
                View Existing Issues
              </Button>
            </Paper>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
