
import type { Level } from './types';

export const GRID_SIZE = 12;

export const LEVELS: Level[] = [
  {
    id: 1,
    gridSize: GRID_SIZE,
    player1Start: { x: 1, y: 1 },
    player2Start: { x: 10, y: 10 },
    goal1: { x: 10, y: 1 },
    goal2: { x: 1, y: 10 },
    walls: [
      { x: 5, y: 0 }, { x: 5, y: 1 }, { x: 5, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 }, { x: 5, y: 5 },
      { x: 6, y: 6 }, { x: 6, y: 7 }, { x: 6, y: 8 }, { x: 6, y: 9 }, { x: 6, y: 10 }, { x: 6, y: 11 },
    ],
  },
  {
    id: 2,
    gridSize: GRID_SIZE,
    player1Start: { x: 1, y: 5 },
    player2Start: { x: 1, y: 6 },
    goal1: { x: 10, y: 5 },
    goal2: { x: 10, y: 6 },
    walls: [
      { x: 5, y: 0 }, { x: 5, y: 1 }, { x: 5, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 }, { x: 5, y: 5 },
      { x: 5, y: 6 },
      { x: 6, y: 6 }, { x: 6, y: 7 }, { x: 6, y: 8 }, { x: 6, y: 9 }, { x: 6, y: 10 }, { x: 6, y: 11 },
    ],
  },
  {
    id: 3,
    gridSize: GRID_SIZE,
    player1Start: { x: 5, y: 1 },
    player2Start: { x: 6, y: 1 },
    goal1: { x: 5, y: 10 },
    goal2: { x: 6, y: 10 },
    walls: [
      { x: 0, y: 5 }, { x: 1, y: 5 }, { x: 2, y: 5 }, { x: 3, y: 5 }, { x: 4, y: 5 },
      { x: 7, y: 5 }, { x: 8, y: 5 }, { x: 9, y: 5 }, { x: 10, y: 5 }, { x: 11, y: 5 },
    ],
  }
];
