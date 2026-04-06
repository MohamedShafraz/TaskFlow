"use client";

import { User } from "@/types";
import { Button, Card } from "@/components";

interface UserListProps {
  users: User[];
  onSelect?: (user: User) => void;
  onDelete?: (id: string) => Promise<void>;
  loading?: boolean;
}

export function UserList({ users, onSelect, onDelete, loading = false }: UserListProps) {
  if (users.length === 0) {
    return (
      <Card hover>
        <div className="text-center py-12">
          <svg className="w-16 h-16 mx-auto text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M19 13H5" />
          </svg>
          <p className="text-slate-400 text-lg">No users found yet. Create one to get started.</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {users.map((user) => (
        <Card key={user.id} hover>
          <div className="flex items-center justify-between">
            <div className="flex-1 flex items-start space-x-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                {user.firstName.charAt(0)}{user.lastName.charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-white">
                  {user.firstName} {user.lastName}
                </h3>
                <p className="text-slate-400 text-sm">{user.email}</p>
                {user.phoneNumber && (
                  <p className="text-slate-500 text-sm mt-1">{user.phoneNumber}</p>
                )}
              </div>
            </div>
            <div className="flex gap-3">
              {onSelect && (
                <Button size="sm" variant="secondary" onClick={() => onSelect(user)}>
                  View Details
                </Button>
              )}
              {onDelete && (
                <Button
                  size="sm"
                  variant="danger"
                  loading={loading}
                  onClick={() => onDelete(user.id)}
                >
                  Remove
                </Button>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
