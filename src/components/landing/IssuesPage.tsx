import {
  BugReportOutlined as BugReportOutlinedIcon,
  MenuBookOutlined as MenuBookOutlinedIcon,
  ViewListRounded as ViewListRoundedIcon,
} from '@mui/icons-material';
import { Box, Button, Chip, Container, Paper, Stack, Typography } from '@mui/material';
import { useAtomValue } from 'jotai';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { paths } from '../../routing/paths';
import { createdIssuesAtom } from '../../store/boardAtoms';
import { cardShadowSx, pageBackgroundSx, tintedIconSx } from '../../theme/pageStyles';
import type { CardType } from '../../types/board';
import { toPlainText } from '../forms/richText';

const typeMeta: Record<CardType, { label: string; icon: typeof BugReportOutlinedIcon }> = {
  bug: { label: 'Bug', icon: BugReportOutlinedIcon },
  task: { label: 'Task', icon: ViewListRoundedIcon },
  story: { label: 'Story', icon: MenuBookOutlinedIcon },
};

function readText(value: unknown, fallback = '—') {
  return toPlainText(value, fallback);
}

export function IssuesPage() {
  const issues = useAtomValue(createdIssuesAtom);
  const navigate = useNavigate();

  const openIssue = (issueId: string) => {
    navigate(paths.issue(issueId));
  };

  return (
    <Box
      sx={{
        ...pageBackgroundSx,
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="md">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.6rem' } }}>
            Existing Issues
          </Typography>
          <Typography sx={{ color: 'text.secondary', mt: 1 }}>
            {issues.length} {issues.length === 1 ? 'issue' : 'issues'} in memory
          </Typography>
        </Box>

        {issues.length === 0 ? (
          <Paper elevation={0} sx={{ p: 4, borderRadius: 4, textAlign: 'center' }}>
            <Typography sx={{ fontWeight: 800, mb: 1 }}>No issues yet</Typography>
            <Typography sx={{ color: 'text.secondary', mb: 2 }}>
              Create an issue to see it listed here.
            </Typography>
            <Button variant="contained" component={RouterLink} to={paths.createIssue}>
              Create Issue
            </Button>
          </Paper>
        ) : (
          <Stack spacing={1.5}>
            {issues.map((issue) => {
              const meta = typeMeta[issue.type];
              const Icon = meta.icon;

              return (
                <Paper
                  key={issue.id}
                  elevation={0}
                  role="button"
                  tabIndex={0}
                  onClick={() => openIssue(issue.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      openIssue(issue.id);
                    }
                  }}
                  sx={{
                    p: { xs: 2, sm: 2.5 },
                    borderRadius: 3,
                    ...cardShadowSx,
                    cursor: 'pointer',
                    transition: 'box-shadow 0.2s ease, transform 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-1px)',
                    },
                    '&:focus-visible': {
                      outline: '2px solid',
                      outlineColor: 'primary.main',
                      outlineOffset: 2,
                    },
                  }}
                >
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={1.5}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="flex-start">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 1.5,
                          display: 'grid',
                          placeItems: 'center',
                          ...tintedIconSx,
                          flexShrink: 0,
                        }}
                      >
                        <Icon fontSize="small" />
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight: 800 }}>
                          {readText(issue.values.summary, 'Untitled issue')}
                        </Typography>
                        <Typography sx={{ color: 'text.secondary', fontSize: 14, mt: 0.5 }}>
                          {readText(issue.values.description, 'No description provided.')}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1}>
                      <Chip label={meta.label} size="small" />
                      <Chip
                        label={readText(issue.values.priority, 'medium')}
                        size="small"
                        sx={{ textTransform: 'capitalize' }}
                      />
                    </Stack>
                  </Stack>
                </Paper>
              );
            })}
          </Stack>
        )}
      </Container>
    </Box>
  );
}
