import { Priority } from '@/lib/types';

interface PriorityBadgeProps {
  priority: Priority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const classes = {
    Low: 'priority-badge-low',
    Medium: 'priority-badge-medium',
    High: 'priority-badge-high',
  };

  return (
    <span className={`flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full ${classes[priority]}`}>
      {priority}
    </span>
  );
}
