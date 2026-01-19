export type Priority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  createdAt: number;
}

export type FilterType = 'all' | 'active' | 'completed';
export type SortType = 'newest' | 'priority';

export interface UIPreferences {
  filter: FilterType;
  priorityFilter: Priority | null;
  sort: SortType;
}

export interface AppState {
  tasks: Task[];
  prefs: UIPreferences;
  searchQuery: string;
}
