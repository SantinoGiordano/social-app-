"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getFollowing, SubscriptionUser } from "@/app/lib/subscriptions";

export default function FriendsPage() {
  const [friends, setFriends] = useState<SubscriptionUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFriends() {
      try {
        const data = await getFollowing();
        setFriends(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load friends");
      } finally {
        setLoading(false);
      }
    }

    loadFriends();
  }, []);

  return (
    <main className="max-w-2xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Friends</h1>

        <span className="text-sm text-gray-500">
          Following {friends.length}
        </span>
      </div>

      {loading && <p className="text-gray-500">Loading friends...</p>}

      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && friends.length === 0 && (
        <div className="text-center py-12">
          <h2 className="text-lg font-semibold">No subscriptions yet</h2>

          <p className="text-gray-500 mt-2">
            Search for users and subscribe to their profiles.
          </p>
        </div>
      )}

      <div className="space-y-3">
        {friends.map((user) => (
          <Link
            key={user.id}
            href={`/profile/${user.id}`}
            className="flex items-center justify-between p-4 rounded-xl border hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-lg font-semibold">
                  {user.username.charAt(0).toUpperCase()}
                </span>
              </div>

              <div>
                <p className="font-semibold">{user.username}</p>

                <p className="text-sm text-gray-500">@{user.username}</p>
              </div>
            </div>

            <span className="text-gray-400">View profile →</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
