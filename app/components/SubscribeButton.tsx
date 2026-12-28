"use client";

import { useEffect, useState } from "react";

import {
  subscribeToUser,
  unsubscribeFromUser,
  checkSubscription,
} from "../lib/subscriptions";

interface SubscribeButtonProps {
  userId: string;
}

export default function SubscribeButton({ userId }: SubscribeButtonProps) {
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadStatus() {
      try {
        const status = await checkSubscription(userId);

        if (active) {
          setSubscribed(status);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Could not check subscription",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadStatus();

    return () => {
      active = false;
    };
  }, [userId]);

  async function handleSubscribe() {
    if (updating) return;

    setUpdating(true);
    setError("");

    try {
      if (subscribed) {
        await unsubscribeFromUser(userId);
        setSubscribed(false);
      } else {
        await subscribeToUser(userId);
        setSubscribed(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setUpdating(false);
    }
  }

  if (loading) {
    return (
      <button disabled className="rounded-lg px-4 py-2 bg-gray-200">
        Loading...
      </button>
    );
  }

  return (
    <div>
      <button
        onClick={handleSubscribe}
        disabled={updating}
        className={`rounded-lg px-4 py-2 font-medium transition ${
          subscribed
            ? "bg-gray-200 text-gray-800 hover:bg-red-100 hover:text-red-600"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        {updating ? "Please wait..." : subscribed ? "Subscribed" : "Subscribe"}
      </button>

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
