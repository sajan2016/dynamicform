import {
  DesktopWindowsOutlined as DesktopWindowsOutlinedIcon,
  PersonOutlineRounded as PersonOutlineRoundedIcon,
} from '@mui/icons-material';
import { Box, Grid, InputAdornment, MenuItem, TextField } from '@mui/material';
import { useFieldApi } from '@data-driven-forms/react-form-renderer';
import { FieldLabel } from './FieldLabel';
import type { FieldComponentProps } from './fieldProps';
import { getFieldGridProps } from './gridProps';

interface SelectOption {
  label: string;
  value: string;
}

export function IconSelectField(props: FieldComponentProps) {
  const { input, label, placeholder, icon, isDisabled, options = [], FormFieldGridProps } = useFieldApi(props);
  const grid = getFieldGridProps(FormFieldGridProps);
  const Icon = icon === 'assignee' ? PersonOutlineRoundedIcon : DesktopWindowsOutlinedIcon;

  return (
    <Grid item xs={grid.xs ?? 12} md={grid.md}>
      <FieldLabel label={label} />
      <TextField
        select
        fullWidth
        disabled={Boolean(isDisabled)}
        value={input.value ?? ''}
        onChange={input.onChange}
        onBlur={input.onBlur}
        onFocus={input.onFocus}
        SelectProps={{
          displayEmpty: true,
          renderValue: (value) => {
            if (!value) {
              return (
                <Box component="span" sx={{ color: 'text.disabled' }}>
                  {placeholder}
                </Box>
              );
            }
            const option = (options as SelectOption[]).find((item) => item.value === value);
            return option?.label ?? String(value);
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Icon sx={{ color: 'text.secondary' }} />
            </InputAdornment>
          ),
        }}
      >
        <MenuItem value="">
          <em>{placeholder}</em>
        </MenuItem>
        {(options as SelectOption[]).map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    </Grid>
  );
}
