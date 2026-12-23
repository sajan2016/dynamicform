export type CardType = 'bug' | 'task' | 'story';

export type ColumnId = 'todo' | 'in-progress' | 'done';

export type CardValues = Record<string, unknown>;

export interface BoardCard {
  id: string;
  type: CardType;
  columnId: ColumnId;
  values: CardValues;
}

export interface BoardColumn {
  id: ColumnId;
  title: string;
  cardIds: string[];
}

export interface BoardState {
  columns: BoardColumn[];
  cards: Record<string, BoardCard>;
}
