import { useEffect, useState, useMemo, type ReactNode, useCallback } from "react";
import { isToday, isAfter } from "date-fns";
import type { FilterType, Task, TaskContextType } from "../types/taks";
import { TaskContext } from "./TaskContext";
import { mockTasks } from "../mock/mockTasks";

interface TaskProviderProps {
  children: ReactNode;
}

export function TaskProvider({ children }: Readonly<TaskProviderProps>) {
  const [filter, setFilter] = useState<FilterType>("all");
  const [tasks, setTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? (JSON.parse(stored) as Task[]) : mockTasks;
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((task: Task) => {
    setTasks(prev => [...prev, task]);
  }, []);

  const editTask = useCallback((updatedTask: Task) => {
    setTasks(prev => prev.map(task => (task.id === updatedTask.id ? updatedTask : task)));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev =>
      prev.map(task => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const resetTasks = useCallback(() => {
    setTasks(mockTasks);
    localStorage.setItem("tasks", JSON.stringify(mockTasks));
  }, []);

  const getFilteredTasks = useCallback((): Task[] => {
    switch (filter) {
      case "today":
        return tasks.filter(task => task.dueDate && isToday(new Date(task.dueDate)));

      case "ongoing":
        return tasks.filter(
          task => !task.completed && isAfter(task.dueDate ?? "", new Date())
        );

      case "scheduled":
        return tasks.filter(task => task.dueDate !== null);

      case "completed":
        return tasks.filter(task => task.completed);

      default:
        return tasks;
    }
  }, [tasks, filter]);

  const value: TaskContextType = useMemo(
    () => ({
      tasks,
      filteredTasks: getFilteredTasks(),
      filter,
      setFilter,
      addTask,
      editTask,
      resetTasks,
      toggleTask,
      deleteTask,
    }),
    [
      tasks,
      getFilteredTasks,
      filter,
      setFilter,
      addTask,
      editTask,
      toggleTask,
      deleteTask,
      resetTasks,
    ]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
