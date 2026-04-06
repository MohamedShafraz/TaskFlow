"use client";

import { Project } from "@/types";
import { Button, Card } from "@/components";

interface ProjectListProps {
  projects: Project[];
  onSelect?: (project: Project) => void;
  onDelete?: (id: string) => Promise<void>;
  loading?: boolean;
}

export function ProjectList({ projects, onSelect, onDelete, loading = false }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <Card>
        <p className="text-center text-gray-600 py-8">No projects found</p>
      </Card>
    );
  }

  const statusColor = {
    Active: "bg-green-100 text-green-800",
    Completed: "bg-blue-100 text-blue-800",
    OnHold: "bg-yellow-100 text-yellow-800",
  };

  return (
    <div className="space-y-4">
      {projects.map((project) => (
        <Card key={project.id}>
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <h3 className="font-bold text-lg">{project.name}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor[project.status as keyof typeof statusColor]}`}>
                  {project.status}
                </span>
              </div>
              {project.description && (
                <p className="text-gray-600 mb-2">{project.description}</p>
              )}
              {project.startDate && (
                <p className="text-sm text-gray-500">
                  {new Date(project.startDate).toLocaleDateString()} 
                  {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString()}`}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              {onSelect && (
                <Button size="sm" onClick={() => onSelect(project)}>
                  View
                </Button>
              )}
              {onDelete && (
                <Button
                  size="sm"
                  variant="danger"
                  loading={loading}
                  onClick={() => onDelete(project.id)}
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
