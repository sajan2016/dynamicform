import {
  ExpandMoreRounded as ExpandMoreRoundedIcon,
  InfoOutlined as InfoOutlinedIcon,
} from '@mui/icons-material';
import { Accordion, AccordionDetails, AccordionSummary, Grid, TextField, Typography } from '@mui/material';
import { useFieldApi } from '@data-driven-forms/react-form-renderer';
import { accentSurface } from '../../theme/theme';
import type { FieldComponentProps } from './fieldProps';
import { getFieldGridProps } from './gridProps';

export function AccordionTextareaField(props: FieldComponentProps) {
  const { input, label, placeholder, isDisabled, FormFieldGridProps } = useFieldApi(props);
  const grid = getFieldGridProps(FormFieldGridProps);
  const hasValue = Boolean(String(input.value ?? '').trim());

  return (
    <Grid item xs={grid.xs ?? 12} md={grid.md}>
      <Accordion
        disableGutters
        elevation={0}
        defaultExpanded={hasValue}
        sx={{
          bgcolor: accentSurface,
          borderRadius: '12px !important',
          '&:before': { display: 'none' },
        }}
      >
        <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>
          <InfoOutlinedIcon sx={{ color: 'primary.main', mr: 1, fontSize: 20 }} />
          <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>{label}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <TextField
            {...input}
            value={input.value ?? ''}
            disabled={Boolean(isDisabled)}
            placeholder={placeholder}
            multiline
            minRows={3}
            fullWidth
          />
        </AccordionDetails>
      </Accordion>
    </Grid>
  );
}
