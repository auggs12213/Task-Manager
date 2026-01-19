import { Task, Priority, UIPreferences, SortType } from './types';

// Generate unique ID with fallback
function generateId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

// Priority ranking for sorting (High = 3, Medium = 2, Low = 1)
export function priorityRank(priority: Priority): number {
  const ranks: Record<Priority, number> = {
    High: 3,
    Medium: 2,
    Low: 1,
  };
  return ranks[priority];
}

export function createTask(data: { 
  title: string; 
  description?: string; 
  priority?: Priority 
}): Task {
  return {
    id: generateId(),
    title: data.title.trim(),
    description: data.description?.trim() || '',
    priority: data.priority || 'Medium',
    completed: false,
    createdAt: Date.now(),
  };
}

export function addTask(tasks: Task[], task: Task): Task[] {
  return [task, ...tasks];
}

export function updateTask(
  tasks: Task[], 
  id: string, 
  updates: Partial<Pick<Task, 'title' | 'description' | 'priority'>>
): Task[] {
  return tasks.map(task => 
    task.id === id 
      ? { ...task, ...updates } 
      : task
  );
}

export function deleteTask(tasks: Task[], id: string): Task[] {
  return tasks.filter(task => task.id !== id);
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map(task => 
    task.id === id 
      ? { ...task, completed: !task.completed } 
      : task
  );
}

export function filterTasks(
  tasks: Task[], 
  prefs: UIPreferences, 
  searchQuery: string
): Task[] {
  let filtered = [...tasks];

  // Apply search filter
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(task =>
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query)
    );
  }

  // Apply status filter
  if (prefs.filter === 'active') {
    filtered = filtered.filter(task => !task.completed);
  } else if (prefs.filter === 'completed') {
    filtered = filtered.filter(task => task.completed);
  }

  // Apply priority filter
  if (prefs.priorityFilter) {
    filtered = filtered.filter(task => task.priority === prefs.priorityFilter);
  }

  return filtered;
}

export function sortTasks(tasks: Task[], sortMode: SortType): Task[] {
  const sorted = [...tasks];
  
  if (sortMode === 'priority') {
    sorted.sort((a, b) => {
      const priorityDiff = priorityRank(b.priority) - priorityRank(a.priority);
      if (priorityDiff !== 0) return priorityDiff;
      return b.createdAt - a.createdAt;
    });
  } else {
    // newest first
    sorted.sort((a, b) => b.createdAt - a.createdAt);
  }

  return sorted;
}

export function getTaskCounts(tasks: Task[]) {
  return {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };
}
