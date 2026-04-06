"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Select, Card } from "@/components";
import { CreateTaskDto } from "@/types";

interface TaskFormProps {
  onSubmit: (data: CreateTaskDto) => Promise<void>;
  users: Array<{ id: string; firstName: string; lastName: string }>;
  projects: Array<{ id: string; name: string }>;
  loading?: boolean;
}

export function TaskForm({ onSubmit, users, projects, loading = false }: TaskFormProps) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateTaskDto>();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const onFormSubmit = async (data: CreateTaskDto) => {
    try {
      setSubmitError(null);
      await onSubmit(data);
      reset();
    } catch (error) {
      setSubmitError((error as Error).message);
    }
  };

  return (
    <Card className="mb-8">
      <h2 className="text-2xl font-bold mb-6">Create New Task</h2>
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700">{submitError}</p>
          </div>
        )}

        <Input
          label="Task Title"
          placeholder="Task title"
          {...register("title", { required: "Task title is required" })}
          error={errors.title?.message}
        />

        <Input
          label="Description (Optional)"
          placeholder="Task description"
          {...register("description")}
        />

        <Select
          label="Priority"
          options={[
            { value: "Low", label: "Low" },
            { value: "Medium", label: "Medium" },
            { value: "High", label: "High" },
            { value: "Critical", label: "Critical" },
          ]}
          {...register("priority", { required: "Priority is required" })}
          error={errors.priority?.message}
        />

        <Select
          label="Status"
          options={[
            { value: "Pending", label: "Pending" },
            { value: "InProgress", label: "In Progress" },
            { value: "Completed", label: "Completed" },
            { value: "Cancelled", label: "Cancelled" },
          ]}
          {...register("status")}
        />

        <Select
          label="Assign to User"
          options={users.map((u) => ({ value: u.id, label: `${u.firstName} ${u.lastName}` }))}
          {...register("userId", { required: "User is required" })}
          error={errors.userId?.message}
        />

        <Select
          label="Project"
          options={projects.map((p) => ({ value: p.id, label: p.name }))}
          {...register("projectId", { required: "Project is required" })}
          error={errors.projectId?.message}
        />

        <Input
          label="Due Date (Optional)"
          type="date"
          {...register("dueDate")}
        />

        <Button type="submit" loading={loading}>
          Create Task
        </Button>
      </form>
    </Card>
  );
}
