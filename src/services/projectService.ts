import apiClient from "../lib/apiClient";
import { Project, CreateProjectDto, UpdateProjectDto, Task } from "@/types";

export const projectService = {
  // Get all projects
  async getAll(): Promise<Project[]> {
    const { data } = await apiClient.get<Project[]>("/projects");
    return data;
  },

  // Get project by ID
  async getById(id: string): Promise<Project> {
    const { data } = await apiClient.get<Project>(`/projects/${id}`);
    return data;
  },

  // Get project with its tasks
  async getProjectWithTasks(id: string): Promise<Project & { tasks: Task[] }> {
    const { data } = await apiClient.get(`/projects/${id}/tasks`);
    return data;
  },

  // Create project
  async create(project: CreateProjectDto): Promise<Project> {
    const { data } = await apiClient.post<Project>("/projects", project);
    return data;
  },

  // Update project
  async update(id: string, project: UpdateProjectDto): Promise<Project> {
    const { data } = await apiClient.put<Project>(`/projects/${id}`, project);
    return data;
  },

  // Delete project
  async delete(id: string): Promise<void> {
    await apiClient.delete(`/projects/${id}`);
  },
};
