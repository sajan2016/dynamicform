import type { UseFieldApiConfig } from '@data-driven-forms/react-form-renderer';

export type FieldComponentProps = UseFieldApiConfig & {
  label?: string;
  placeholder?: string;
  isRequired?: boolean;
  isDisabled?: boolean;
  options?: Array<{ label: string; value: string }>;
  icon?: string;
  FormFieldGridProps?: {
    xs?: number;
    md?: number;
  };
};
