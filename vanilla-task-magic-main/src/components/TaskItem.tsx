import { useState } from 'react';
import { Check, Pencil, Trash2, X, Save } from 'lucide-react';
import { Task, Priority } from '@/lib/types';
import { PriorityBadge } from './PriorityBadge';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onUpdate: (id: string, title: string, description: string, priority: Priority) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onUpdate, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);
  const [editPriority, setEditPriority] = useState(task.priority);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onUpdate(task.id, editTitle, editDescription, editPriority);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority);
    setIsEditing(false);
  };

  const handleDelete = () => {
    onDelete(task.id);
    setShowDeleteConfirm(false);
  };

  if (isEditing) {
    return (
      <div className="bg-card rounded-xl p-4 shadow-task border border-primary/20">
        <div className="space-y-3">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-background border border-input
              focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-foreground"
            placeholder="Task title"
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-background border border-input
              focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-foreground resize-none"
            placeholder="Description"
            rows={2}
          />
          <div className="flex items-center gap-3">
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as Priority)}
              className="px-3 py-2 rounded-lg bg-background border border-input
                focus:border-primary outline-none text-foreground cursor-pointer"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <div className="flex-1" />
            <button
              onClick={handleCancel}
              className="p-2 rounded-lg text-muted-foreground hover:bg-accent transition-colors"
              aria-label="Cancel editing"
            >
              <X size={18} />
            </button>
            <button
              onClick={handleSave}
              disabled={!editTitle.trim()}
              className="flex items-center gap-1.5 px-3 py-2 bg-primary text-primary-foreground
                rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-all"
            >
              <Save size={16} />
              Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card rounded-xl p-4 shadow-task hover:shadow-task-hover transition-all duration-200 group
      ${task.completed ? 'task-completed' : ''}`}>
      {showDeleteConfirm ? (
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-foreground">Delete this task?</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="px-3 py-1.5 text-sm rounded-lg text-muted-foreground hover:bg-accent transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              className="px-3 py-1.5 text-sm rounded-lg bg-destructive text-destructive-foreground
                hover:opacity-90 transition-all"
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-3">
          <button
            onClick={() => onToggle(task.id)}
            className={`flex-shrink-0 mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center
              transition-all duration-200
              ${task.completed 
                ? 'bg-primary border-primary text-primary-foreground' 
                : 'border-muted-foreground/40 hover:border-primary'}`}
            aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.completed && <Check size={14} strokeWidth={3} />}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 mb-1">
              <h3 className={`task-title font-medium text-foreground leading-tight
                ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                {task.title}
              </h3>
              <PriorityBadge priority={task.priority} />
            </div>
            {task.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">{task.description}</p>
            )}
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
              aria-label="Edit task"
            >
              <Pencil size={16} />
            </button>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
              aria-label="Delete task"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
