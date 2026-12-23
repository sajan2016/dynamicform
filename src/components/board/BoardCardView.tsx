import { Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import type { BoardCard } from '../../types/board';

interface BoardCardViewProps {
  card: BoardCard;
}

export function BoardCardView({ card }: BoardCardViewProps) {
  const title = typeof card.values.title === 'string' ? card.values.title : 'Untitled card';

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack spacing={1}>
          <Chip label={card.type} size="small" sx={{ alignSelf: 'flex-start', textTransform: 'capitalize' }} />
          <Typography variant="subtitle1">{title}</Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}
