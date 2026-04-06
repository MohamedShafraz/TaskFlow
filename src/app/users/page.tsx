"use client";

import { useEffect } from "react";
import { useUserStore } from "@/lib/store/userStore";
import { UserForm, UserList, Loading, Error } from "@/components";

export default function UsersPage() {
  const { users, loading, error, fetchUsers, addUser, deleteUser } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-12">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl">
            👥
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Users Management</h1>
            <p className="text-slate-400 text-lg mt-1">Manage your team members</p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <UserForm onSubmit={addUser} loading={loading} />

      {/* Error Section */}
      {error && <Error message={error} onRetry={fetchUsers} />}

      {/* Content Section */}
      {loading && users.length === 0 ? (
        <Loading message="Fetching users..." />
      ) : (
        <div>
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white">All Users</h2>
              <p className="text-slate-400 text-lg mt-2">
                <span className="font-semibold text-purple-400">{users.length}</span> total users
              </p>
            </div>
            {users.length > 0 && (
              <div className="inline-flex items-center space-x-2 bg-slate-700/50 rounded-lg px-4 py-2 border border-slate-600">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2 1 1 0 000-2zM7 8a2 2 0 11-4 0 2 2 0 014 0zM7 9h6v7H7V9z" />
                </svg>
                <span className="text-slate-300 text-sm font-medium">All systems operational</span>
              </div>
            )}
          </div>
          <UserList users={users} onDelete={deleteUser} />
        </div>
      )}
    </div>
  );
}
