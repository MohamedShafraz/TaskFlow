import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  email: string;
  name: string;
  token?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email: string, _password: string) => {
        set({ isLoading: true, error: null });
        try {
          // Mock authentication - replace with actual API call
          // const response = await axios.post('/api/auth/login', { email, password });
          const mockUser: User = {
            id: "user_" + Math.random().toString(36).substr(2, 9),
            email,
            name: email.split("@")[0],
            token: "mock_token_" + Date.now(),
          };
          set({ user: mockUser, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Login failed",
            isLoading: false,
          });
          throw error;
        }
      },

      register: async (email: string, _password: string, name: string) => {
        set({ isLoading: true, error: null });
        try {
          // Mock registration - replace with actual API call
          // const response = await axios.post('/api/auth/register', { email, password, name });
          const mockUser: User = {
            id: "user_" + Math.random().toString(36).substr(2, 9),
            email,
            name,
            token: "mock_token_" + Date.now(),
          };
          set({ user: mockUser, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Registration failed",
            isLoading: false,
          });
          throw error;
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, error: null });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: "auth-storage",
    }
  )
);
