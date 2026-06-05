import { create } from 'zustand';

export type TaskStatus = 'pending' | 'completed' | 'cancelled';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
}

interface TaskStore {
  tasks: Task[];
  loading: boolean;
  fetchTasks: () => Promise<void>;
  addTask: (title: string, description: string) => Promise<void>;
  completeTask: (id: string, completedAt: string) => Promise<void>;
  cancelTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

const API_BASE = '/api';

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  loading: false,

  fetchTasks: async () => {
    set({ loading: true });
    try {
      const response = await fetch(`${API_BASE}/tasks`);
      const tasks = await response.json();
      set({ tasks, loading: false });
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      set({ loading: false });
    }
  },

  addTask: async (title: string, description: string) => {
    try {
      const response = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      });
      const newTask = await response.json();
      set((state) => ({ tasks: [...state.tasks, newTask] }));
    } catch (error) {
      console.error('Failed to add task:', error);
    }
  },

  completeTask: async (id: string, completedAt: string) => {
    try {
      await fetch(`${API_BASE}/tasks/${id}/complete`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completedAt }),
      });
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, status: 'completed', completedAt } : task
        ),
      }));
    } catch (error) {
      console.error('Failed to complete task:', error);
    }
  },

  cancelTask: async (id: string) => {
    try {
      await fetch(`${API_BASE}/tasks/${id}/cancel`, {
        method: 'PUT',
      });
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, status: 'cancelled' } : task
        ),
      }));
    } catch (error) {
      console.error('Failed to cancel task:', error);
    }
  },

  deleteTask: async (id: string) => {
    try {
      await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'DELETE',
      });
      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
      }));
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  },
}));
