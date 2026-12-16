
"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AuthForm from "../../components/auth/authform";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [loading, isAuthenticated, router]);

  if (loading || isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <AuthForm mode="login" />
    </main>
  );
}
