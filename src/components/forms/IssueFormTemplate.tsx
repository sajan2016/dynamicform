import { Box, Button, Grid, Stack } from '@mui/material';
import { useFormApi } from '@data-driven-forms/react-form-renderer';
import type { ReactNode } from 'react';

interface IssueFormTemplateProps {
  formFields: ReactNode[];
  onClear?: () => void;
  readOnly?: boolean;
  onBack?: () => void;
}

export function IssueFormTemplate({ formFields, onClear, readOnly, onBack }: IssueFormTemplateProps) {
  const formOptions = useFormApi();

  return (
    <Box
      component="form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (readOnly) {
          return;
        }
        void formOptions.handleSubmit();
      }}
    >
      <Grid container spacing={2}>
        {formFields}
      </Grid>
      <Stack
        direction={{ xs: 'column-reverse', sm: 'row' }}
        spacing={1.5}
        justifyContent="flex-end"
        sx={{ mt: 3 }}
      >
        {readOnly ? (
          <Button variant="contained" onClick={onBack} sx={{ minWidth: 140, px: 2.5 }}>
            Back to issues
          </Button>
        ) : (
          <>
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => {
                formOptions.reset();
                onClear?.();
              }}
              sx={{ minWidth: 96, borderColor: 'divider' }}
            >
              Clear
            </Button>
            <Button type="submit" variant="contained" sx={{ minWidth: 140, px: 2.5 }}>
              Create Issue
            </Button>
          </>
        )}
      </Stack>
    </Box>
  );
}
