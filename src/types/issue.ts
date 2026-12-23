import type { CardType } from './board';

export interface CreatedIssue {
  id: string;
  type: CardType;
  values: Record<string, unknown>;
}
