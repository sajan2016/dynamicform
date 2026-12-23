import { Box, Paper, Stack, Typography } from '@mui/material';
import { useAtomValue } from 'jotai';
import { cardsByColumnAtom } from '../../store/boardAtoms';
import { BoardCardView } from './BoardCardView';

export function BoardView() {
  const columns = useAtomValue(cardsByColumnAtom);

  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: {
          xs: '1fr',
          md: 'repeat(3, minmax(0, 1fr))',
        },
      }}
    >
      {columns.map((column) => (
        <Paper
          key={column.id}
          elevation={0}
          sx={{
            p: 2,
            minHeight: { xs: 180, md: 420 },
            bgcolor: 'background.paper',
            border: 1,
            borderColor: 'divider',
          }}
        >
          <Stack spacing={1.5}>
            <Typography variant="subtitle2" color="text.secondary">
              {column.title} · {column.cards.length}
            </Typography>
            {column.cards.map((card) => (
              <BoardCardView key={card.id} card={card} />
            ))}
          </Stack>
        </Paper>
      ))}
    </Box>
  );
}
