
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
export async function checkSubscription(userId: string) {
  const response = await fetch(
    `${API_URL}/api/subscriptions/status/${userId}`,
    {
      headers: getHeaders(),
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not check subscription");
  }

  return data.subscribed as boolean;
}
