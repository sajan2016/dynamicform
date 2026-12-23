export interface FormSchemaField {
  component: string;
  name: string;
  label?: string;
  [key: string]: unknown;
}

export interface FormSchema {
  title?: string;
  description?: string;
  fields: FormSchemaField[];
}
