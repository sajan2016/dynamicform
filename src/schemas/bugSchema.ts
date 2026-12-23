import { validatorTypes } from '@data-driven-forms/react-form-renderer';
import type { FormSchema } from '../types/form';

export const bugSchema: FormSchema = {
  title: 'Bug',
  fields: [
    {
      component: 'labeled-text',
      name: 'summary',
      label: 'Summary',
      placeholder: 'e.g. Login button is not working',
      isRequired: true,
      validate: [{ type: validatorTypes.REQUIRED }],
      FormFieldGridProps: { xs: 12, md: 8 },
    },
    {
      component: 'priority-select',
      name: 'priority',
      label: 'Priority',
      isRequired: true,
      initialValue: 'high',
      validate: [{ type: validatorTypes.REQUIRED }],
      FormFieldGridProps: { xs: 12, md: 4 },
      options: [
        { label: 'Low', value: 'low' },
        { label: 'Medium', value: 'medium' },
        { label: 'High', value: 'high' },
      ],
    },
    {
      component: 'description-editor',
      name: 'description',
      label: 'Description',
      placeholder: 'Describe the issue in detail...',
      FormFieldGridProps: { xs: 12 },
    },
    {
      component: 'icon-select',
      name: 'environment',
      label: 'Environment',
      placeholder: 'Select environment',
      icon: 'environment',
      FormFieldGridProps: { xs: 12, md: 6 },
      options: [
        { label: 'Production', value: 'production' },
        { label: 'Staging', value: 'staging' },
        { label: 'Development', value: 'development' },
      ],
    },
    {
      component: 'icon-select',
      name: 'assignee',
      label: 'Assignee',
      placeholder: 'Select assignee',
      icon: 'assignee',
      FormFieldGridProps: { xs: 12, md: 6 },
      options: [
        { label: 'Alex Rivera', value: 'alex-rivera' },
        { label: 'Sam Patel', value: 'sam-patel' },
        { label: 'Jordan Lee', value: 'jordan-lee' },
      ],
    },
    {
      component: 'accordion-textarea',
      name: 'reproductionDetails',
      label: 'Reproduction Details (Optional)',
      placeholder: 'Steps, expected result, and actual result',
      FormFieldGridProps: { xs: 12 },
    },
  ],
};
