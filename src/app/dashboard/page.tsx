"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  const options = [
    {
      icon: "📋",
      title: "Tasks",
      description:
        "Manage and track your daily tasks with priorities, status, and deadlines",
      href: "/tasks",
      color: "from-pink-500 to-pink-600",
      stats: "Track progress",
    },
    {
      icon: "📊",
      title: "Projects",
      description:
        "Organize large initiatives and coordinate team efforts across multiple projects",
      href: "/projects",
      color: "from-purple-500 to-purple-600",
      stats: "Manage workflows",
    },
    {
      icon: "👥",
      title: "Users",
      description: "View team members and manage user permissions and roles",
      href: "/users",
      color: "from-blue-500 to-blue-600",
      stats: "Team management",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Dashboard</h1>
              <p className="text-slate-400 mt-1">
                Welcome back,{" "}
                <span className="font-semibold text-slate-200">{user.name}</span>
                ! 👋
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-6 py-2 border border-slate-600 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-purple-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              Get started with TaskFlow
            </h2>
            <p className="text-slate-300">
              Choose an option below to manage your tasks, projects, or team members.
            </p>
          </div>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {options.map((option, index) => (
            <Link key={index} href={option.href}>
              <div
                className="h-full cursor-pointer group hover:shadow-xl transition-all duration-300 bg-slate-800 border border-slate-700 rounded-lg p-6"
                style={{
                  minHeight: "300px",
                }}
              >
                <div className="h-full flex flex-col">
                  {/* Icon */}
                  <div
                    className={`text-5xl mb-4 transform group-hover:scale-110 transition-transform`}
                  >
                    {option.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                    {option.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm flex-grow mb-4">
                    {option.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-slate-400 bg-slate-700/50 px-3 py-1 rounded-full">
                      {option.stats}
                    </span>
                    <span className="text-2xl text-purple-400 group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>

                  {/* Button */}
                  <button
                    className={`w-full bg-gradient-to-r ${option.color} text-white font-semibold py-2 rounded-lg transition-all group-hover:shadow-lg`}
                  >
                    Access {option.title}
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Active Tasks", value: "0", color: "text-pink-400" },
            { label: "Projects", value: "0", color: "text-purple-400" },
            { label: "Team Members", value: "0", color: "text-blue-400" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-lg p-6 text-center"
            >
              <p className="text-slate-400 text-sm mb-2">{stat.label}</p>
              <p className={`text-4xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
