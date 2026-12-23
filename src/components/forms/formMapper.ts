import { componentMapper } from '@data-driven-forms/mui-component-mapper';
import { AccordionTextareaField } from './AccordionTextareaField';
import { DescriptionEditorField } from './DescriptionEditorField';
import { IconSelectField } from './IconSelectField';
import { LabeledTextField } from './LabeledTextField';
import { PrioritySelectField } from './PrioritySelectField';

export const issueFormMapper = {
  ...componentMapper,
  'labeled-text': LabeledTextField,
  'priority-select': PrioritySelectField,
  'description-editor': DescriptionEditorField,
  'icon-select': IconSelectField,
  'accordion-textarea': AccordionTextareaField,
};
