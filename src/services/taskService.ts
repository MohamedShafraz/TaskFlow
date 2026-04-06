import apiClient from "../lib/apiClient";
import { Task, TaskWithDetails, CreateTaskDto, UpdateTaskDto } from "@/types";

export const taskService = {
  // Get all tasks
  async getAll(): Promise<Task[]> {
    const { data } = await apiClient.get<Task[]>("/tasks");
    return data;
  },

  // Get task by ID
  async getById(id: string): Promise<Task> {
    const { data } = await apiClient.get<Task>(`/tasks/${id}`);
    return data;
  },

  // Get task with user and project details
  async getTaskDetails(id: string): Promise<TaskWithDetails> {
    const { data } = await apiClient.get<TaskWithDetails>(`/tasks/${id}/details`);
    return data;
  },

  // Get all tasks for a user
  async getByUserId(userId: string): Promise<Task[]> {
    const { data } = await apiClient.get<Task[]>(`/tasks/user/${userId}`);
    return data;
  },

  // Get all tasks in a project
  async getByProjectId(projectId: string): Promise<Task[]> {
    const { data } = await apiClient.get<Task[]>(`/tasks/project/${projectId}`);
    return data;
  },

  // Create task
  async create(task: CreateTaskDto): Promise<Task> {
    const { data } = await apiClient.post<Task>("/tasks", task);
    return data;
  },

  // Update task
  async update(id: string, task: UpdateTaskDto): Promise<Task> {
    const { data } = await apiClient.put<Task>(`/tasks/${id}`, task);
    return data;
  },

  // Delete task
  async delete(id: string): Promise<void> {
    await apiClient.delete(`/tasks/${id}`);
  },
};
