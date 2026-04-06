"use client";

import { Task } from "@/types";
import { Button, Card } from "@/components";

interface TaskListProps {
  tasks: Task[];
  onSelect?: (task: Task) => void;
  onDelete?: (id: string) => Promise<void>;
  loading?: boolean;
}

export function TaskList({ tasks, onSelect, onDelete, loading = false }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <Card>
        <p className="text-center text-gray-600 py-8">No tasks found</p>
      </Card>
    );
  }

  const statusColor = {
    Pending: "bg-gray-100 text-gray-800",
    InProgress: "bg-blue-100 text-blue-800",
    Completed: "bg-green-100 text-green-800",
    Cancelled: "bg-red-100 text-red-800",
  };

  const priorityColor = {
    Low: "text-gray-600",
    Medium: "text-yellow-600",
    High: "text-orange-600",
    Critical: "text-red-600",
  };

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <Card key={task.id}>
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <h3 className="font-bold text-lg">{task.title}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor[task.status as keyof typeof statusColor]}`}>
                  {task.status}
                </span>
              </div>
              {task.description && (
                <p className="text-gray-600 mb-2">{task.description}</p>
              )}
              <p className={`text-sm font-medium ${priorityColor[task.priority as keyof typeof priorityColor]}`}>
                Priority: {task.priority}
              </p>
              {task.dueDate && (
                <p className="text-sm text-gray-500">
                  Due: {new Date(task.dueDate).toLocaleDateString()}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              {onSelect && (
                <Button size="sm" onClick={() => onSelect(task)}>
                  View
                </Button>
              )}
              {onDelete && (
                <Button
                  size="sm"
                  variant="danger"
                  loading={loading}
                  onClick={() => onDelete(task.id)}
                >
                  Delete
                </Button>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
