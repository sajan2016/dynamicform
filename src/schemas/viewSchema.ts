import type { FormSchema } from '../types/form';

export function toViewSchema(schema: FormSchema): FormSchema {
  return {
    ...schema,
    fields: schema.fields.map((field) => ({
      ...field,
      isDisabled: true,
    })),
  };
}
