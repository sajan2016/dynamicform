import { Grid, TextField } from '@mui/material';
import { useFieldApi } from '@data-driven-forms/react-form-renderer';
import { FieldLabel } from './FieldLabel';
import type { FieldComponentProps } from './fieldProps';
import { getFieldGridProps } from './gridProps';

export function LabeledTextField(props: FieldComponentProps) {
  const { input, meta, label, placeholder, isRequired, isDisabled, FormFieldGridProps, validateOnMount } =
    useFieldApi(props);
  const error = Boolean((meta.touched || validateOnMount) && meta.error);
  const grid = getFieldGridProps(FormFieldGridProps);

  return (
    <Grid item xs={grid.xs ?? 12} md={grid.md}>
      <FieldLabel label={label} required={Boolean(isRequired)} />
      <TextField
        {...input}
        fullWidth
        disabled={Boolean(isDisabled)}
        placeholder={placeholder}
        error={error}
        helperText={error ? String(meta.error) : undefined}
      />
    </Grid>
  );
}
