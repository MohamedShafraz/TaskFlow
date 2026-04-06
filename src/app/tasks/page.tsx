"use client";

import { useEffect } from "react";
import { useTaskStore } from "@/lib/store/taskStore";
import { useUserStore } from "@/lib/store/userStore";
import { useProjectStore } from "@/lib/store/projectStore";
import { TaskForm, TaskList, Loading, Error } from "@/components";

export default function TasksPage() {
  const { tasks, loading, error, fetchTasks, addTask, deleteTask } = useTaskStore();
  const { users, fetchUsers } = useUserStore();
  const { projects, fetchProjects } = useProjectStore();

  useEffect(() => {
    fetchTasks();
    fetchUsers();
    fetchProjects();
  }, [fetchTasks, fetchUsers, fetchProjects]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Tasks Management</h1>
      
      {users.length > 0 && projects.length > 0 && (
        <TaskForm onSubmit={addTask} users={users} projects={projects} loading={loading} />
      )}

      {error && <Error message={error} onRetry={fetchTasks} />}

      {loading && tasks.length === 0 ? (
        <Loading message="Fetching tasks..." />
      ) : (
        <div>
          <h2 className="text-2xl font-bold mb-6">All Tasks ({tasks.length})</h2>
          <TaskList tasks={tasks} onDelete={deleteTask} />
        </div>
      )}
    </div>
  );
}
