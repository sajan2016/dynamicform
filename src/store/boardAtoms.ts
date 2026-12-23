import { atom } from 'jotai';
import { seedBoard } from '../data/seedBoard';
import { seedIssues } from '../data/seedIssues';
import { defaultThemeSelection, type ThemeSelection } from '../theme/themes';
import type { BoardCard, BoardColumn, CardType } from '../types/board';
import type { CreatedIssue } from '../types/issue';

export const columnsAtom = atom<BoardColumn[]>(seedBoard.columns);

export const cardsAtom = atom<Record<string, BoardCard>>(seedBoard.cards);

export const selectedCardIdAtom = atom<string | null>(null);

export const isFormOpenAtom = atom(false);

export const cardTypeAtom = atom<CardType>('bug');

export const createdIssuesAtom = atom<CreatedIssue[]>(seedIssues);

export const themeSelectionAtom = atom<ThemeSelection>(defaultThemeSelection);

export const cardsByColumnAtom = atom((get) => {
  const columns = get(columnsAtom);
  const cards = get(cardsAtom);

  return columns.map((column) => ({
    ...column,
    cards: column.cardIds
      .map((cardId) => cards[cardId])
      .filter((card): card is BoardCard => Boolean(card)),
  }));
});
