export type FilterType = "all" | "today" | "ongoing" | "scheduled" | "completed";

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  dueDate: string | null | undefined;
  list?: string;
}

export interface TaskContextType {
  tasks: Task[];
  filteredTasks: Task[];
  filter: FilterType;

  setFilter: (filter: FilterType) => void;

  addTask: (task: Task) => void;
  editTask: (task: Task) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  resetTasks: () => void;
}
