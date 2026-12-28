"use client";

import { useEffect, useState } from "react";
import {
  getSubscriptionCounts,
  SubscriptionCounts,
} from "../lib/subscriptions";

interface Props {
  userId: string;
}

export default function SubscriptionStats({ userId }: Props) {
  const [counts, setCounts] = useState<SubscriptionCounts>({
    following: 0,
    subscribers: 0,
  });

  useEffect(() => {
    let active = true;

    async function loadCounts() {
      try {
        const data = await getSubscriptionCounts(userId);

        if (active) {
          setCounts(data);
        }
      } catch (error) {
        console.error("Could not load subscription counts:", error);
      }
    }

    loadCounts();

    return () => {
      active = false;
    };
  }, [userId]);

  return (
    <div className="flex items-center gap-6 text-white">
      <div>
        <span className="font-bold">{counts.subscribers}</span>
        <span className="text-gray-500 ml-1">Subscribers</span>
      </div>

      <div>
        <span className="font-bold">{counts.following}</span>
        <span className="text-gray-500 ml-1">Following</span>
      </div>
    </div>
  );
}
