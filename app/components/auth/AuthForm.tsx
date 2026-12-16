
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

interface AuthFormProps {
  mode: "login" | "register";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();

  const { login, register } = useAuth();

  const isRegister = mode === "register";

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");

    if (!username.trim() && !isRegister) {
      setError("Please enter your username or email.");
      return;
    }

    if (isRegister && !username.trim()) {
      setError("Username is required.");
      return;
    }

    if (isRegister && !email.trim()) {
      setError("Email is required.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (isRegister && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setSubmitting(true);

      if (isRegister) {
        await register(username, email, password);
      } else {
        await login(username, password);
      }

      router.push("/dashboard");

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Authentication failed."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md text-white">

      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          {isRegister ? "Create Account" : "Welcome Back"}
        </h1>

        <p className="mt-3 text-gray-400">
          {isRegister
            ? "Create an account to get started."
            : "Sign in to continue to your account."}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-gray-800 bg-gray-900 p-8 shadow-xl"
      >

        {isRegister && (
          <div>
            <label className="mb-2 block text-sm font-medium">
              Username
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              required
              className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 outline-none transition focus:border-blue-500"
            />
          </div>
        )}

        {isRegister && (
          <div>
            <label className="mb-2 block text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 outline-none transition focus:border-blue-500"
            />
          </div>
        )}

        {!isRegister && (
          <div>
            <label className="mb-2 block text-sm font-medium">
              Username or Email
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username or email"
              autoComplete="username"
              required
              className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 outline-none transition focus:border-blue-500"
            />
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoComplete={
              isRegister ? "new-password" : "current-password"
            }
            required
            className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 outline-none transition focus:border-blue-500"
          />
        </div>

        {isRegister && (
          <div>
            <label className="mb-2 block text-sm font-medium">
              Confirm Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              autoComplete="new-password"
              required
              className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 outline-none transition focus:border-blue-500"
            />
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-800 bg-red-950/50 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting
            ? "Please wait..."
            : isRegister
              ? "Create Account"
              : "Sign In"}
        </button>

        <div className="text-center text-sm text-gray-400">
          {isRegister
            ? "Already have an account? "
            : "Don't have an account? "}

          <Link
            href={isRegister ? "/login" : "/register"}
            className="font-medium text-blue-400 hover:text-blue-300"
          >
            {isRegister ? "Login" : "Register"}
          </Link>
        </div>

      </form>
    </div>
  );
}
