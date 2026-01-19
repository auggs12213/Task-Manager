import { useState, useRef, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Priority } from '@/lib/types';

interface TaskFormProps {
  onAdd: (title: string, description: string, priority: Priority) => void;
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [error, setError] = useState('');
  const titleRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Title is required');
      titleRef.current?.focus();
      return;
    }

    onAdd(title, description, priority);
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setError('');
  };

  useEffect(() => {
    if (title.trim()) setError('');
  }, [title]);

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-xl p-4 sm:p-6 shadow-task">
      <div className="space-y-4">
        <div>
          <label htmlFor="task-title" className="block text-sm font-medium mb-2">
            Task Title <span className="text-destructive">*</span>
          </label>
          <input
            ref={titleRef}
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className={`w-full px-4 py-3 rounded-lg bg-background border transition-all duration-200
              ${error ? 'border-destructive ring-2 ring-destructive/20' : 'border-input focus:border-primary focus:ring-2 focus:ring-primary/20'}
              outline-none text-foreground placeholder:text-muted-foreground`}
          />
          {error && (
            <p className="mt-1.5 text-sm text-destructive">{error}</p>
          )}
        </div>

        <div>
          <label htmlFor="task-description" className="block text-sm font-medium mb-2">
            Description <span className="text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="task-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add more details..."
            rows={2}
            className="w-full px-4 py-3 rounded-lg bg-background border border-input
              focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none
              text-foreground placeholder:text-muted-foreground resize-none transition-all duration-200"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-end sm:justify-between">
          <div className="flex-1 sm:max-w-[200px]">
            <label htmlFor="task-priority" className="block text-sm font-medium mb-2">
              Priority
            </label>
            <select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="w-full px-4 py-3 rounded-lg bg-background border border-input
                focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none
                text-foreground cursor-pointer transition-all duration-200"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground
              rounded-lg font-medium hover:opacity-90 active:scale-[0.98]
              transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <Plus size={20} />
            Add Task
          </button>
        </div>
      </div>
    </form>
  );
}
