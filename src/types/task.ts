export type TaskStatus = "Pending" | "InProgress" | "Completed" | "Cancelled";
export type TaskPriority = "Low" | "Medium" | "High" | "Critical";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  userId: string;
  projectId: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaskWithDetails extends Task {
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  project?: {
    id: string;
    name: string;
    status: string;
  };
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  userId: string;
  projectId: string;
}

export interface UpdateTaskDto extends Partial<CreateTaskDto> {}
