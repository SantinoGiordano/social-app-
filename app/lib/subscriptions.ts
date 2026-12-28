
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

function getHeaders() {
  const token = localStorage.getItem("auth_token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export interface SubscriptionUser {
  id: string;
  username: string;
  createdAt: string;
}

export interface SubscriptionCounts {
  following: number;
  subscribers: number;
}

// SUBSCRIBE
export async function subscribeToUser(userId: string) {
  const response = await fetch(
    `${API_URL}/api/subscriptions/${userId}`,
    {
      method: "POST",
      headers: getHeaders(),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not subscribe");
  }

  return data;
}

// UNSUBSCRIBE
export async function unsubscribeFromUser(userId: string) {
  const response = await fetch(
    `${API_URL}/api/subscriptions/${userId}`,
    {
      method: "DELETE",
      headers: getHeaders(),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not unsubscribe");
  }

  return data;
}

// GET YOUR FOLLOWING LIST
export async function getFollowing(): Promise<SubscriptionUser[]> {
  const response = await fetch(
    `${API_URL}/api/subscriptions`,
    {
      headers: getHeaders(),
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not get subscriptions");
  }

  return data.subscriptions;
}

// GET SOMEONE'S SUBSCRIBERS
export async function getSubscribers(
  userId: string
): Promise<SubscriptionUser[]> {
  const response = await fetch(
    `${API_URL}/api/subscriptions/subscribers/${userId}`,
    {
      headers: getHeaders(),
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not get subscribers");
  }

  return data.subscribers;
}

// GET SUBSCRIPTION COUNTS
export async function getSubscriptionCounts(
  userId: string
): Promise<SubscriptionCounts> {
  const response = await fetch(
    `${API_URL}/api/subscriptions/counts/${userId}`,
    {
      headers: getHeaders(),
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not get counts");
  }

  return data;
}

// CHECK SUBSCRIPTION STATUS

export async function checkSubscription(
  userId: string
): Promise<boolean> {

  try {
    const response = await fetch(
      `${API_URL}/api/subscriptions/status/${userId}`,
      {
        method: "GET",
        headers: getHeaders(),
        cache: "no-store",
      }
    );

    // Handle unauthorized users.
    if (response.status === 401) {
      throw new Error("Please log in to continue.");
    }

    // Handle missing routes.
    if (response.status === 404) {
      throw new Error("Subscription endpoint not found.");
    }

    if (!response.ok) {
      throw new Error("Unable to check subscription.");
    }

    const data = await response.json();

    return data.subscribed === true;

  } catch (error) {
    console.error("Subscription check failed:", error);
    throw error;
  }
}
