import { Dialog, DialogContent, DialogTitle, useMediaQuery, useTheme } from '@mui/material';
import { FormRenderer } from '@data-driven-forms/react-form-renderer';
import { FormTemplate, componentMapper } from '@data-driven-forms/mui-component-mapper';
import { cardSchemas } from '../../schemas';
import type { CardType } from '../../types/board';

interface CardFormDialogProps {
  open: boolean;
  cardType: CardType;
  onClose: () => void;
}

export function CardFormDialog({ open, cardType, onClose }: CardFormDialogProps) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Dialog open={open} onClose={onClose} fullScreen={fullScreen}>
      <DialogTitle sx={{ textTransform: 'capitalize' }}>{cardSchemas[cardType].title} form</DialogTitle>
      <DialogContent>
        <FormRenderer
          schema={cardSchemas[cardType]}
          componentMapper={componentMapper}
          FormTemplate={FormTemplate}
          onSubmit={onClose}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}
