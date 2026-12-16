
"use client";


import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      router.replace(
        isAuthenticated ? "/dashboard" : "/login"
      );
    }
  }, [loading, isAuthenticated, router]);

  return (
    <main className="flex min-h-screen items-center justify-center">
      <p className="text-gray-400">Loading...</p>
    </main>
  );
}
