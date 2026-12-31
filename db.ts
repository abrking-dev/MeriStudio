import Dexie, { type Table } from 'dexie';

export interface LearningProgress {
  id: 'main';
  xp: number;
  completedLessons: string[];
  lastActivityDate: string;
  streak: number;
  updatedAt: string;
}

export interface SavedModel {
  id: string;
  title: string;
  nodes: unknown[];
  edges: unknown[];
  updatedAt: string;
}

class MeriStudioDB extends Dexie {
  progress!: Table<LearningProgress, string>;
  models!: Table<SavedModel, string>;

  constructor() {
    super('MeriStudioDB');
    this.version(1).stores({
      progress: 'id, updatedAt',
      models: 'id, updatedAt'
    });
  }
}

export const db = new MeriStudioDB();

export const DEFAULT_PROGRESS: LearningProgress = {
  id: 'main',
  xp: 0,
  completedLessons: [],
  lastActivityDate: '',
  streak: 0,
  updatedAt: new Date().toISOString()
};
