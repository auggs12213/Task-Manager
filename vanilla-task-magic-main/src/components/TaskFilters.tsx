import { Search, SlidersHorizontal } from 'lucide-react';
import { FilterType, Priority, SortType } from '@/lib/types';

interface TaskFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  priorityFilter: Priority | null;
  onPriorityFilterChange: (priority: Priority | null) => void;
  sort: SortType;
  onSortChange: (sort: SortType) => void;
}

export function TaskFilters({
  searchQuery,
  onSearchChange,
  filter,
  onFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  sort,
  onSortChange,
}: TaskFiltersProps) {
  const filterButtons: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Done' },
  ];

  const priorityButtons: { value: Priority | null; label: string }[] = [
    { value: null, label: 'Any' },
    { value: 'High', label: 'High' },
    { value: 'Medium', label: 'Medium' },
    { value: 'Low', label: 'Low' },
  ];

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-card border border-input
            focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none
            text-foreground placeholder:text-muted-foreground transition-all"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        {/* Status Filter */}
        <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
          {filterButtons.map(btn => (
            <button
              key={btn.value}
              onClick={() => onFilterChange(btn.value)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all
                ${filter === btn.value 
                  ? 'bg-card text-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'}`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <SlidersHorizontal size={16} className="text-muted-foreground flex-shrink-0" />
          <div className="flex items-center gap-1">
            {priorityButtons.map(btn => (
              <button
                key={String(btn.value)}
                onClick={() => onPriorityFilterChange(btn.value)}
                className={`px-2.5 py-1 text-xs font-medium rounded-full transition-all whitespace-nowrap
                  ${priorityFilter === btn.value
                    ? btn.value === 'High' ? 'priority-badge-high'
                      : btn.value === 'Medium' ? 'priority-badge-medium'
                      : btn.value === 'Low' ? 'priority-badge-low'
                      : 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground'}`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortType)}
          className="px-3 py-2 text-sm rounded-lg bg-card border border-input
            focus:border-primary outline-none text-foreground cursor-pointer"
        >
          <option value="newest">Newest First</option>
          <option value="priority">By Priority</option>
        </select>
      </div>
    </div>
  );
}
