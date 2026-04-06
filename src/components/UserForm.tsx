"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Card } from "@/components";
import { CreateUserDto } from "@/types";

interface UserFormProps {
  onSubmit: (data: CreateUserDto) => Promise<void>;
  loading?: boolean;
}

export function UserForm({ onSubmit, loading = false }: UserFormProps) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateUserDto>();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const onFormSubmit = async (data: CreateUserDto) => {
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
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Add New User</h2>
        <p className="text-slate-400">Create a new user account for your team</p>
      </div>
      
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {submitError && (
          <div className="bg-gradient-to-r from-red-500/20 to-red-600/20 border-2 border-red-500/50 rounded-lg p-4">
            <p className="text-red-400 font-medium">{submitError}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="First Name"
            placeholder="John"
            {...register("firstName", { required: "First name is required" })}
            error={errors.firstName?.message}
          />

          <Input
            label="Last Name"
            placeholder="Doe"
            {...register("lastName", { required: "Last name is required" })}
            error={errors.lastName?.message}
          />
        </div>

        <Input
          label="Email Address"
          type="email"
          placeholder="john.doe@example.com"
          {...register("email", { 
            required: "Email is required",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email address" }
          })}
          error={errors.email?.message}
        />

        <Input
          label="Phone Number (Optional)"
          type="tel"
          placeholder="+1 (555) 123-4567"
          {...register("phoneNumber")}
        />

        <Button type="submit" loading={loading} className="w-full">
          <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create User
        </Button>
      </form>
    </Card>
  );
}
