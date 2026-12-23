import { validatorTypes } from '@data-driven-forms/react-form-renderer';
import type { FormSchema } from '../types/form';

export const taskSchema: FormSchema = {
  title: 'Task',
  fields: [
    {
      component: 'labeled-text',
      name: 'summary',
      label: 'Summary',
      placeholder: 'e.g. Update the onboarding checklist',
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
      placeholder: 'Describe the work item...',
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
