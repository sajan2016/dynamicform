import { Typography } from '@mui/material';

interface FieldLabelProps {
  label?: string;
  required?: boolean;
}

export function FieldLabel({ label, required }: FieldLabelProps) {
  if (!label) {
    return null;
  }

  return (
    <Typography
      component="label"
      sx={{
        display: 'block',
        mb: 0.75,
        fontSize: 13,
        fontWeight: 700,
        color: 'text.primary',
      }}
    >
      {label}
      {required ? (
        <Typography component="span" sx={{ color: 'error.main', ml: 0.25 }}>
          *
        </Typography>
      ) : null}
    </Typography>
  );
}
