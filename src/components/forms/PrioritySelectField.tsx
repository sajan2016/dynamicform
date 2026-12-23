import {
  ArrowDownwardRounded as ArrowDownwardRoundedIcon,
  ArrowUpwardRounded as ArrowUpwardRoundedIcon,
  RemoveRounded as RemoveRoundedIcon,
} from '@mui/icons-material';
import { Grid, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useFieldApi } from '@data-driven-forms/react-form-renderer';
import { FieldLabel } from './FieldLabel';
import type { FieldComponentProps } from './fieldProps';
import { getFieldGridProps } from './gridProps';

interface PriorityOption {
  label: string;
  value: string;
}

const priorityMeta: Record<string, { color: string; icon: typeof ArrowUpwardRoundedIcon }> = {
  high: { color: '#ef4444', icon: ArrowUpwardRoundedIcon },
  medium: { color: '#f59e0b', icon: RemoveRoundedIcon },
  low: { color: '#16a34a', icon: ArrowDownwardRoundedIcon },
};

export function PrioritySelectField(props: FieldComponentProps) {
  const { input, label, isRequired, isDisabled, options = [], FormFieldGridProps } = useFieldApi(props);
  const grid = getFieldGridProps(FormFieldGridProps);
  const selected = priorityMeta[String(input.value)] ?? priorityMeta.medium;
  const Icon = selected.icon;

  return (
    <Grid item xs={grid.xs ?? 12} md={grid.md}>
      <FieldLabel label={label} required={Boolean(isRequired)} />
      <TextField
        select
        fullWidth
        disabled={Boolean(isDisabled)}
        value={input.value ?? ''}
        onChange={input.onChange}
        onBlur={input.onBlur}
        onFocus={input.onFocus}
        SelectProps={{
          renderValue: (value) => {
            const option = (options as PriorityOption[]).find((item) => item.value === value);
            return (
              <Stack direction="row" spacing={1} alignItems="center">
                <Icon sx={{ fontSize: 18, color: selected.color }} />
                <Typography sx={{ fontWeight: 600 }}>{option?.label ?? String(value)}</Typography>
              </Stack>
            );
          },
        }}
      >
        {(options as PriorityOption[]).map((option) => {
          const meta = priorityMeta[option.value] ?? priorityMeta.medium;
          const OptionIcon = meta.icon;
          return (
            <MenuItem key={option.value} value={option.value}>
              <Stack direction="row" spacing={1} alignItems="center">
                <OptionIcon sx={{ fontSize: 18, color: meta.color }} />
                {option.label}
              </Stack>
            </MenuItem>
          );
        })}
      </TextField>
    </Grid>
  );
}
