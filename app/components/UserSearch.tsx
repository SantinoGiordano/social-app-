"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, User, Loader2, X } from "lucide-react";
import SubscribeButton from "./SubscribeButton";

interface SearchUser {
  id: string;
  username: string;
}

export default function UserSearch() {
  const [username, setUsername] = useState("");
  const [users, setUsers] = useState<SearchUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const searchUsername = username.trim();

    if (searchUsername.length < 2) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUsers([]);
      setLoading(false);
      setError("");
      return;
    }

    let cancelled = false;

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("auth_token");

        if (!token) {
          throw new Error("You must be logged in to search.");
        }

        const API_URL =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

        const response = await fetch(
          `${API_URL}/api/users/search?username=${encodeURIComponent(searchUsername)}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error("Failed to search accounts.");
        }

        const data: SearchUser[] = await response.json();

        if (!cancelled) {
          setUsers(data);
        }
      } catch (err) {
        if (!cancelled) {
          setUsers([]);
          setError(
            err instanceof Error ? err.message : "Something went wrong.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [username]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Search Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Find People</h1>

        <p className="text-sm text-gray-500 mt-1">
          Search for people by their username.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Search usernames..."
          className="w-full h-14 pl-12 pr-12 rounded-xl border border-gray-200 bg-white text-gray-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {username && (
          <button
            onClick={() => setUsername("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            aria-label="Clear search"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Search Results */}
      <div className="mt-5">
        {username.trim().length < 2 && (
          <p className="text-sm text-gray-400 text-center py-8">
            Enter at least 2 characters to search.
          </p>
        )}

        {loading && (
          <div className="flex justify-center items-center gap-2 py-8 text-gray-500">
            <Loader2 size={20} className="animate-spin" />
            <span>Searching accounts...</span>
          </div>
        )}

        {!loading && error && (
          <p className="text-center text-red-500 py-6">{error}</p>
        )}

        {!loading &&
          !error &&
          username.trim().length >= 2 &&
          users.length === 0 && (
            <p className="text-center text-gray-400 py-8">No accounts found.</p>
          )}

        {!loading && users.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              People ({users.length})
            </p>

            {users.map((user) => (
              <Link
                key={user.id}
                href={`/profile/${user.id}`}
                className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 hover:border-gray-200 transition-all"
              >
                {/* Avatar Placeholder */}
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <User size={24} />
                </div>

                {/* Username */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">
                    {user.username}
                  </p>

                  <p className="text-sm text-gray-400">View profile</p>
                </div>

                <span className="text-gray-400 text-xl">→</span>
                <div className="flex items-center justify-between p-3 border-b">
                  <div>
                    <p className="font-semibold">{user.username}</p>
                  </div>

                  <SubscribeButton userId={user.id} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
