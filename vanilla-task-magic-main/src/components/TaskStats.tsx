import { CheckCircle2, Circle, ListTodo } from 'lucide-react';

interface TaskStatsProps {
  total: number;
  active: number;
  completed: number;
}

export function TaskStats({ total, active, completed }: TaskStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      <div className="bg-card rounded-xl p-3 sm:p-4 shadow-task text-center">
        <div className="flex items-center justify-center gap-2 mb-1">
          <ListTodo size={18} className="text-primary" />
          <span className="text-2xl sm:text-3xl font-bold text-foreground">{total}</span>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground">Total</p>
      </div>
      
      <div className="bg-card rounded-xl p-3 sm:p-4 shadow-task text-center">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Circle size={18} className="text-[hsl(var(--priority-medium))]" />
          <span className="text-2xl sm:text-3xl font-bold text-foreground">{active}</span>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground">Active</p>
      </div>
      
      <div className="bg-card rounded-xl p-3 sm:p-4 shadow-task text-center">
        <div className="flex items-center justify-center gap-2 mb-1">
          <CheckCircle2 size={18} className="text-[hsl(var(--priority-low))]" />
          <span className="text-2xl sm:text-3xl font-bold text-foreground">{completed}</span>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground">Done</p>
      </div>
    </div>
  );
}
