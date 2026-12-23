import type { BoardState } from '../types/board';

export const seedBoard: BoardState = {
  columns: [
    { id: 'todo', title: 'To do', cardIds: ['card-1', 'card-2'] },
    { id: 'in-progress', title: 'In progress', cardIds: ['card-3'] },
    { id: 'done', title: 'Done', cardIds: ['card-4'] },
  ],
  cards: {
    'card-1': {
      id: 'card-1',
      type: 'task',
      columnId: 'todo',
      values: {
        title: 'Define board layout',
        description: 'Sketch the desktop and mobile Dynamic Issue Form layout.',
        priority: 'medium',
      },
    },
    'card-2': {
      id: 'card-2',
      type: 'story',
      columnId: 'todo',
      values: {
        title: 'Schema-driven card form',
        userStory: 'As a visitor, I can create a card from a form schema.',
        estimate: 3,
      },
    },
    'card-3': {
      id: 'card-3',
      type: 'bug',
      columnId: 'in-progress',
      values: {
        title: 'Dialog overflows on small screens',
        severity: 'high',
        steps: 'Open the card form on a phone-sized viewport.',
      },
    },
    'card-4': {
      id: 'card-4',
      type: 'task',
      columnId: 'done',
      values: {
        title: 'Choose project stack',
        description: 'React, Jotai, MUI, and Data Driven Forms.',
        priority: 'low',
      },
    },
  },
};
