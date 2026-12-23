import {
  DescriptionOutlined as DescriptionOutlinedIcon,
  OpenInNewRounded as OpenInNewRoundedIcon,
} from '@mui/icons-material';
import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';
import { FormRenderer } from '@data-driven-forms/react-form-renderer';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { paths } from '../../routing/paths';
import { cardSchemas } from '../../schemas';
import { toViewSchema } from '../../schemas/viewSchema';
import { cardTypeAtom, createdIssuesAtom } from '../../store/boardAtoms';
import { cardShadowSx, tintedIconSx } from '../../theme/pageStyles';
import type { CardType } from '../../types/board';
import type { CreatedIssue } from '../../types/issue';
import { issueFormMapper } from '../forms/formMapper';
import { IssueFormTemplate } from '../forms/IssueFormTemplate';
import { IssueTypePicker } from './IssueTypePicker';
import { SchemaDialog } from './SchemaDialog';

interface IssueFormCardProps {
  issue?: CreatedIssue;
}

export function IssueFormCard({ issue }: IssueFormCardProps) {
  const [cardType, setCardType] = useAtom(cardTypeAtom);
  const [createdIssues, setCreatedIssues] = useAtom(createdIssuesAtom);
  const navigate = useNavigate();
  const [schemaOpen, setSchemaOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const isView = Boolean(issue);
  const activeType = issue?.type ?? cardType;
  const schema = cardSchemas[activeType];
  const renderedSchema = isView ? toViewSchema(schema) : schema;

  const handleTypeChange = (nextType: CardType) => {
    if (isView) {
      return;
    }
    setCardType(nextType);
    setSuccessMessage('');
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3 },
        borderRadius: 4,
        ...cardShadowSx,
      }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        sx={{ mb: 2.5 }}
      >
        <Stack direction="row" spacing={1.25} alignItems="center">
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 1.5,
              display: 'grid',
              placeItems: 'center',
              ...tintedIconSx,
            }}
          >
            <DescriptionOutlinedIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 22 }}>
              {isView ? 'View Issue' : 'Create Issue'}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: 13 }}>
              {isView
                ? 'Stored values are shown in the schema-driven form'
                : 'Select an issue type to load a dynamic form'}
            </Typography>
          </Box>
        </Stack>
        <Button
          variant="outlined"
          startIcon={<OpenInNewRoundedIcon />}
          onClick={() => setSchemaOpen(true)}
          sx={{ borderColor: 'divider', color: 'text.primary' }}
        >
          View Form Schema
        </Button>
      </Stack>

      <IssueTypePicker value={activeType} onChange={handleTypeChange} disabled={isView} />

      {successMessage ? (
        <Alert
          severity="success"
          sx={{ mt: 2 }}
          action={
            <Button color="inherit" size="small" onClick={() => navigate(paths.issues)}>
              View issues
            </Button>
          }
        >
          {successMessage}
        </Alert>
      ) : null}

      <Box sx={{ mt: 2.5 }}>
        <FormRenderer
          key={issue?.id ?? cardType}
          schema={renderedSchema}
          initialValues={issue?.values}
          componentMapper={issueFormMapper}
          FormTemplate={IssueFormTemplate}
          FormTemplateProps={{
            readOnly: isView,
            onClear: () => setSuccessMessage(''),
            onBack: () => navigate(paths.issues),
          }}
          onSubmit={(values) => {
            if (isView) {
              return;
            }
            setCreatedIssues([
              ...createdIssues,
              { id: `issue-${createdIssues.length + 1}`, type: cardType, values },
            ]);
            setSuccessMessage(`${schema.title} created in memory. Refreshing the page resets the demo.`);
          }}
        />
      </Box>

      <SchemaDialog open={schemaOpen} schema={renderedSchema} onClose={() => setSchemaOpen(false)} />
    </Paper>
  );
}
