"use client";

import { useEffect } from "react";
import { useProjectStore } from "@/lib/store/projectStore";
import { ProjectForm, ProjectList, Loading, Error } from "@/components";

export default function ProjectsPage() {
  const { projects, loading, error, fetchProjects, addProject, deleteProject } = useProjectStore();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Projects Management</h1>
      
      <ProjectForm onSubmit={addProject} loading={loading} />

      {error && <Error message={error} onRetry={fetchProjects} />}

      {loading && projects.length === 0 ? (
        <Loading message="Fetching projects..." />
      ) : (
        <div>
          <h2 className="text-2xl font-bold mb-6">All Projects ({projects.length})</h2>
          <ProjectList projects={projects} onDelete={deleteProject} />
        </div>
      )}
    </div>
  );
}
