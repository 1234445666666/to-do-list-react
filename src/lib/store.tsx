import { create } from "zustand";
import { ITaskData } from "../types/form.types.ts";

interface TaskStore {
  tasks: ITaskData[];
  deleteTask: (id: ITaskData["id"]) => void;
  createTask: (newTask: Omit<ITaskData, "id">) => void;
  updateTask: (
    id: ITaskData["id"],
    newTask: Omit<ITaskData, "id" | "deadline">
  ) => void;
  toggleCompleted: (id: ITaskData["id"]) => void;
  deleteAll: () => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),

  createTask: (newTask) =>
    set((state) => ({
      tasks: [...state.tasks, { id: Date.now(), ...newTask }],
    })),

  updateTask: (id, newTask) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...newTask } : task
      ),
    })),

  toggleCompleted: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      ),
    })),

  deleteAll: () =>
    set({
      tasks: [],
    }),
}));
