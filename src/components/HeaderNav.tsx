"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export function HeaderNav() {
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Navigation Links */}
      <div className="hidden md:flex items-center space-x-1">
        {isAuthenticated ? (
          <>
            <Link
              href="/users"
              className="px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-200"
            >
              👥 Users
            </Link>
            <Link
              href="/projects"
              className="px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-200"
            >
              📋 Projects
            </Link>
            <Link
              href="/tasks"
              className="px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-200"
            >
              ✅ Tasks
            </Link>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-200"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg transition-all duration-200"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>

      {/* User Menu / Logout */}
      {isAuthenticated && user && (
        <div className="flex items-center space-x-4">
          <span className="text-sm text-slate-300 hidden sm:inline">
            {user.name}
          </span>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-200"
          >
            Logout
          </button>
        </div>
      )}
    </>
  );
}
