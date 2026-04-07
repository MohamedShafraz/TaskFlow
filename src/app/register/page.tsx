"use client";

import React, { useState } from "react";
import { TextBox, TextBoxChangeEvent } from "@progress/kendo-react-inputs";
import { Loader } from "@progress/kendo-react-indicators";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading, error, clearError } = useAuthStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");

    if (!name || !email || !password || !confirmPassword) {
      setLocalError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setLocalError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setLocalError("Password must be at least 6 characters");
      return;
    }

    try {
      await register(email, password, name);
      router.push("/dashboard");
    } catch {
      setLocalError("Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 mb-4">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">TaskFlow</h1>
          <p className="text-slate-400">Create your account</p>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleRegister}
          className="bg-slate-800 rounded-xl border border-slate-700 p-8 space-y-5 shadow-2xl"
        >
          {/* Error Message */}
          {(localError || error) && (
            <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
              <p className="text-red-300 text-sm font-medium">
                {localError || error}
              </p>
            </div>
          )}

          {/* Name Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-white">
              Full Name
            </label>
            <TextBox
              value={name}
              onChange={(e: TextBoxChangeEvent) => {
                setName(String(e.value || ""));
                clearError();
              }}
              placeholder="John Doe"
              className="w-full"
              style={{
                fontSize: "1rem",
                padding: "0.75rem",
                backgroundColor: "#1e293b",
                color: "#fff",
                border: "1px solid #475569",
                borderRadius: "0.5rem",
              }}
              disabled={isLoading}
            />
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-white">
              Email Address
            </label>
            <TextBox
              value={email}
              onChange={(e: TextBoxChangeEvent) => {
                setEmail(String(e.value || ""));
                clearError();
              }}
              placeholder="you@example.com"
              className="w-full"
              style={{
                fontSize: "1rem",
                padding: "0.75rem",
                backgroundColor: "#1e293b",
                color: "#fff",
                border: "1px solid #475569",
                borderRadius: "0.5rem",
              }}
              disabled={isLoading}
            />
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-white">
              Password
            </label>
            <TextBox
              type="password"
              value={password}
              onChange={(e: TextBoxChangeEvent) => {
                setPassword(String(e.value || ""));
                clearError();
              }}
              placeholder="••••••••"
              className="w-full"
              style={{
                fontSize: "1rem",
                padding: "0.75rem",
                backgroundColor: "#1e293b",
                color: "#fff",
                border: "1px solid #475569",
                borderRadius: "0.5rem",
              }}
              disabled={isLoading}
            />
          </div>

          {/* Confirm Password Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-white">
              Confirm Password
            </label>
            <TextBox
              type="password"
              value={confirmPassword}
              onChange={(e: TextBoxChangeEvent) => {
                setConfirmPassword(String(e.value || ""));
                clearError();
              }}
              placeholder="••••••••"
              className="w-full"
              style={{
                fontSize: "1rem",
                padding: "0.75rem",
                backgroundColor: "#1e293b",
                color: "#fff",
                border: "1px solid #475569",
                borderRadius: "0.5rem",
              }}
              disabled={isLoading}
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleRegister}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader themeColor="info" />
                Creating account...
              </span>
            ) : (
              "Create Account"
            )}
          </button>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-slate-400 text-sm">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
