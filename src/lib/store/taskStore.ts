import { create } from "zustand";
import { Task, CreateTaskDto, UpdateTaskDto } from "@/types";
import { taskService } from "@/services";

interface TaskState {
  tasks: Task[];
  selectedTask: Task | null;
  loading: boolean;
  error: string | null;

  fetchTasks: () => Promise<void>;
  fetchTaskById: (id: string) => Promise<void>;
  fetchTasksByUserId: (userId: string) => Promise<void>;
  fetchTasksByProjectId: (projectId: string) => Promise<void>;
  addTask: (task: CreateTaskDto) => Promise<void>;
  updateTask: (id: string, task: UpdateTaskDto) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  setSelectedTask: (task: Task | null) => void;
  reset: () => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  selectedTask: null,
  loading: false,
  error: null,

  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const tasks = await taskService.getAll();
      set({ tasks });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  fetchTaskById: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const task = await taskService.getById(id);
      set({ selectedTask: task });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  fetchTasksByUserId: async (userId: string) => {
    set({ loading: true, error: null });
    try {
      const tasks = await taskService.getByUserId(userId);
      set({ tasks });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  fetchTasksByProjectId: async (projectId: string) => {
    set({ loading: true, error: null });
    try {
      const tasks = await taskService.getByProjectId(projectId);
      set({ tasks });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  addTask: async (taskData) => {
    set({ loading: true, error: null });
    try {
      const newTask = await taskService.create(taskData);
      set((state) => ({ tasks: [...state.tasks, newTask] }));
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  updateTask: async (id: string, taskData) => {
    set({ loading: true, error: null });
    try {
      const updatedTask = await taskService.update(id, taskData);
      set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? updatedTask : t)),
        selectedTask: state.selectedTask?.id === id ? updatedTask : state.selectedTask,
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  deleteTask: async (id: string) => {
    set({ loading: true, error: null });
    try {
      await taskService.delete(id);
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
        selectedTask: state.selectedTask?.id === id ? null : state.selectedTask,
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  setSelectedTask: (task) => set({ selectedTask: task }),
  reset: () => set({ tasks: [], selectedTask: null, loading: false, error: null }),
}));
