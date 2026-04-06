import apiClient from "@/lib/apiClient";
import { User, CreateUserDto, UpdateUserDto, Task } from "@/types";

export const userService = {
  // Get all users
  async getAll(): Promise<User[]> {
    const { data } = await apiClient.get<User[]>("/users");
    return data;
  },

  // Get user by ID
  async getById(id: string): Promise<User> {
    const { data } = await apiClient.get<User>(`/users/${id}`);
    return data;
  },

  // Get user with their tasks
  async getUserWithTasks(id: string): Promise<User & { tasks: Task[] }> {
    const { data } = await apiClient.get(`/users/${id}/tasks`);
    return data;
  },

  // Create user
  async create(user: CreateUserDto): Promise<User> {
    const { data } = await apiClient.post<User>("/users", user);
    return data;
  },

  // Update user
  async update(id: string, user: UpdateUserDto): Promise<User> {
    const { data } = await apiClient.put<User>(`/users/${id}`, user);
    return data;
  },

  // Delete user
  async delete(id: string): Promise<void> {
    await apiClient.delete(`/users/${id}`);
  },
};
