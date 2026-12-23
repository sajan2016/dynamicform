import { validatorTypes } from '@data-driven-forms/react-form-renderer';
import type { FormSchema } from '../types/form';

export const storySchema: FormSchema = {
  title: 'Story',
  fields: [
    {
      component: 'labeled-text',
      name: 'summary',
      label: 'Summary',
      placeholder: 'e.g. As a user, I can reset my password',
      isRequired: true,
      validate: [{ type: validatorTypes.REQUIRED }],
      FormFieldGridProps: { xs: 12, md: 8 },
    },
    {
      component: 'priority-select',
      name: 'priority',
      label: 'Priority',
      isRequired: true,
      initialValue: 'medium',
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
      placeholder: 'Describe the user need...',
      FormFieldGridProps: { xs: 12 },
    },
    {
      component: 'description-editor',
      name: 'acceptanceCriteria',
      label: 'Acceptance criteria',
      placeholder: 'List the conditions that define done...',
      FormFieldGridProps: { xs: 12 },
    },
    {
      component: 'icon-select',
      name: 'assignee',
      label: 'Assignee',
      placeholder: 'Select assignee',
      icon: 'assignee',
      FormFieldGridProps: { xs: 12 },
      options: [
        { label: 'Alex Rivera', value: 'alex-rivera' },
        { label: 'Sam Patel', value: 'sam-patel' },
        { label: 'Jordan Lee', value: 'jordan-lee' },
      ],
    },
  ],
};
