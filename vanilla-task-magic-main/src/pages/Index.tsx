import { useState, useEffect, useCallback } from 'react';
import { Sparkles, Trash2 } from 'lucide-react';
import { Task, Priority, FilterType, SortType, AppState } from '@/lib/types';
import { getTasks, saveTasks, getPrefs, savePrefs } from '@/lib/storage';
import { createTask, addTask, updateTask, deleteTask, toggleTask, filterTasks, sortTasks, getTaskCounts } from '@/lib/taskManager';
import { TaskForm } from '@/components/TaskForm';
import { TaskFilters } from '@/components/TaskFilters';
import { TaskStats } from '@/components/TaskStats';
import { TaskList } from '@/components/TaskList';
import { Toast } from '@/components/Toast';

const Index = () => {
  const [state, setState] = useState<AppState>(() => ({
    tasks: getTasks(),
    prefs: getPrefs(),
    searchQuery: '',
  }));
  
  const [toast, setToast] = useState<string | null>(null);

  // Persist tasks when they change
  useEffect(() => {
    saveTasks(state.tasks);
  }, [state.tasks]);

  // Persist prefs when they change
  useEffect(() => {
    savePrefs(state.prefs);
  }, [state.prefs]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const handleAddTask = useCallback((title: string, description: string, priority: Priority) => {
    const task = createTask({ title, description, priority });
    setState(prev => ({
      ...prev,
      tasks: addTask(prev.tasks, task),
    }));
    showToast('Task added!');
  }, [showToast]);

  const handleToggleTask = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      tasks: toggleTask(prev.tasks, id),
    }));
  }, []);

  const handleUpdateTask = useCallback((id: string, title: string, description: string, priority: Priority) => {
    setState(prev => ({
      ...prev,
      tasks: updateTask(prev.tasks, id, { title, description, priority }),
    }));
    showToast('Task updated!');
  }, [showToast]);

  const handleDeleteTask = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      tasks: deleteTask(prev.tasks, id),
    }));
    showToast('Task deleted');
  }, [showToast]);

  const handleClearCompleted = useCallback(() => {
    const completedCount = state.tasks.filter(t => t.completed).length;
    if (completedCount === 0) return;
    
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => !t.completed),
    }));
    showToast(`Cleared ${completedCount} completed task${completedCount > 1 ? 's' : ''}`);
  }, [state.tasks, showToast]);

  // Computed values
  const counts = getTaskCounts(state.tasks);
  const filteredTasks = filterTasks(state.tasks, state.prefs, state.searchQuery);
  const sortedTasks = sortTasks(filteredTasks, state.prefs.sort);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <Sparkles className="text-primary" size={28} />
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">TaskFlow</h1>
          </div>
          <p className="text-muted-foreground">Stay organized, get things done</p>
        </header>

        {/* Stats */}
        <section className="mb-6" aria-label="Task statistics">
          <TaskStats {...counts} />
        </section>

        {/* Add Task Form */}
        <section className="mb-6" aria-label="Add new task">
          <TaskForm onAdd={handleAddTask} />
        </section>

        {/* Filters */}
        <section className="mb-6" aria-label="Filter and sort tasks">
          <TaskFilters
            searchQuery={state.searchQuery}
            onSearchChange={(query) => setState(prev => ({ ...prev, searchQuery: query }))}
            filter={state.prefs.filter}
            onFilterChange={(filter: FilterType) => 
              setState(prev => ({ ...prev, prefs: { ...prev.prefs, filter } }))
            }
            priorityFilter={state.prefs.priorityFilter}
            onPriorityFilterChange={(priorityFilter: Priority | null) =>
              setState(prev => ({ ...prev, prefs: { ...prev.prefs, priorityFilter } }))
            }
            sort={state.prefs.sort}
            onSortChange={(sort: SortType) =>
              setState(prev => ({ ...prev, prefs: { ...prev.prefs, sort } }))
            }
          />
        </section>

        {/* Task List */}
        <main aria-label="Task list">
          <TaskList
            tasks={sortedTasks}
            onToggle={handleToggleTask}
            onUpdate={handleUpdateTask}
            onDelete={handleDeleteTask}
          />
        </main>

        {/* Clear Completed */}
        {counts.completed > 0 && (
          <footer className="mt-6 text-center">
            <button
              onClick={handleClearCompleted}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground
                hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
            >
              <Trash2 size={16} />
              Clear {counts.completed} completed task{counts.completed > 1 ? 's' : ''}
            </button>
          </footer>
        )}
      </div>

      {/* Toast */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Index;
