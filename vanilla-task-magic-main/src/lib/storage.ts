import { Task, UIPreferences } from './types';

const TASKS_KEY = 'todo-app-tasks';
const PREFS_KEY = 'todo-app-prefs';

const defaultPrefs: UIPreferences = {
  filter: 'all',
  priorityFilter: null,
  sort: 'newest',
};

export function getTasks(): Task[] {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (!raw) return [];
    
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    
    // Validate each task has required fields
    return parsed.filter((task): task is Task => 
      task && 
      typeof task.id === 'string' &&
      typeof task.title === 'string' &&
      typeof task.completed === 'boolean' &&
      ['Low', 'Medium', 'High'].includes(task.priority)
    );
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Failed to save tasks:', error);
  }
}

export function getPrefs(): UIPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return defaultPrefs;
    
    const parsed = JSON.parse(raw);
    return {
      filter: parsed.filter || 'all',
      priorityFilter: parsed.priorityFilter || null,
      sort: parsed.sort || 'newest',
    };
  } catch {
    return defaultPrefs;
  }
}

export function savePrefs(prefs: UIPreferences): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch (error) {
    console.error('Failed to save preferences:', error);
  }
}
