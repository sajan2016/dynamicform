import { CloseRounded as CloseRoundedIcon } from '@mui/icons-material';
import { Box, Dialog, DialogContent, DialogTitle, IconButton, Typography } from '@mui/material';
import type { FormSchema } from '../../types/form';

interface SchemaDialogProps {
  open: boolean;
  schema: FormSchema;
  onClose: () => void;
}

export function SchemaDialog({ open, schema, onClose }: SchemaDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ pr: 6 }}>
        Form schema
        <IconButton onClick={onClose} sx={{ position: 'absolute', right: 12, top: 12 }} aria-label="Close schema">
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ mb: 1.5, color: 'text.secondary' }}>
          This JSON drives the fields currently shown in the form.
        </Typography>
        <Box
          component="pre"
          sx={{
            m: 0,
            p: 2,
            overflow: 'auto',
            borderRadius: 2,
            bgcolor: 'grey.900',
            color: 'grey.100',
            fontSize: 12,
            lineHeight: 1.6,
          }}
        >
          {JSON.stringify(schema, null, 2)}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
