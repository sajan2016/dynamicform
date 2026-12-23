import type { CardType } from '../types/board';
import type { FormSchema } from '../types/form';
import { bugSchema } from './bugSchema';
import { storySchema } from './storySchema';
import { taskSchema } from './taskSchema';

export const cardSchemas: Record<CardType, FormSchema> = {
  bug: bugSchema,
  task: taskSchema,
  story: storySchema,
};

export { bugSchema, storySchema, taskSchema };
