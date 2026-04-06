"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Select, Card } from "@/components";
import { CreateProjectDto } from "@/types";

interface ProjectFormProps {
  onSubmit: (data: CreateProjectDto) => Promise<void>;
  loading?: boolean;
}

export function ProjectForm({ onSubmit, loading = false }: ProjectFormProps) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateProjectDto>();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const onFormSubmit = async (data: CreateProjectDto) => {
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
      <h2 className="text-2xl font-bold mb-6">Create New Project</h2>
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700">{submitError}</p>
          </div>
        )}

        <Input
          label="Project Name"
          placeholder="My Project"
          {...register("name", { required: "Project name is required" })}
          error={errors.name?.message}
        />

        <Input
          label="Description (Optional)"
          placeholder="Project description"
          {...register("description")}
        />

        <Select
          label="Status"
          options={[
            { value: "Active", label: "Active" },
            { value: "Completed", label: "Completed" },
            { value: "OnHold", label: "On Hold" },
          ]}
          {...register("status")}
        />

        <Input
          label="Start Date (Optional)"
          type="date"
          {...register("startDate")}
        />

        <Input
          label="End Date (Optional)"
          type="date"
          {...register("endDate")}
        />

        <Button type="submit" loading={loading}>
          Create Project
        </Button>
      </form>
    </Card>
  );
}
