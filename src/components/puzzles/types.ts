import type { Item } from '../../types';

export interface PuzzleProps<T extends Item> {
  item: T;
  submitted: boolean;
  /** correct + a short detail like "4 of 6 in the right place" */
  onSubmit: (correct: boolean, detail: string) => void;
}
