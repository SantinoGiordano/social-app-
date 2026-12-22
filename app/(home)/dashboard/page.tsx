
"use client";


import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

export default function DashboardPage() {
  const { user, logout, loading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [loading, isAuthenticated, router]);

  if (loading || !isAuthenticated || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <main className="min-h-screen bg-gray-950">

      <nav className="border-b border-gray-800 bg-gray-900 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">

          <h1 className="text-xl font-bold">
            Social App
          </h1>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium hover:bg-red-700"
          >
            Logout
          </button>

        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-16">

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8">

          <h2 className="text-white  text-3xl font-bold">
            Welcome, {user.username}!
          </h2>

          <p className="mt-3 text-gray-400">
            You are successfully authenticated.
          </p>

          <div className="mt-8 space-y-4">

            <div className="rounded-lg bg-gray-950 p-4">
              <p className="text-sm text-white ">
                User ID
              </p>
              <p className="text-gray-400 mt-1 break-all font-medium">
                {user.id}
              </p>
            </div>

            <div className="rounded-lg bg-gray-950 p-4">
              <p className="text-sm text-white ">
                Username
              </p>
              <p className="text-gray-400 mt-1 font-medium">
                {user.username}
              </p>
            </div>

            <div className="rounded-lg bg-gray-950 p-4">
              <p className="text-sm text-white ">
                Email
              </p>
              <p className="text-gray-400 mt-1 font-medium">
                {user.email}
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
