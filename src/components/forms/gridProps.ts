export interface FieldGridProps {
  xs?: number;
  md?: number;
}

export function getFieldGridProps(value: unknown): FieldGridProps {
  if (value && typeof value === 'object') {
    return value as FieldGridProps;
  }

  return { xs: 12 };
}
