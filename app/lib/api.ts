
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

// USER TYPE
export interface AuthUser {
  id: string;
  username: string;
  email: string;
}

// AUTH RESPONSE
export interface AuthResponse {
  status: string;
  message: string;
  token: string;
  user: AuthUser;
}

// API ERROR RESPONSE
interface ApiError {
  error?: string;
  message?: string;
}

// Generic API request
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    cache: "no-store",
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorData = data as ApiError;

    throw new Error(
      errorData.error ||
      errorData.message ||
      `Request failed: ${response.status}`
    );
  }

  return data as T;
}

// REGISTER USER
export async function registerUser(
  username: string,
  email: string,
  password: string
): Promise<AuthResponse> {

  return apiRequest<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({
      username,
      email,
      password,
    }),
  });
}

// LOGIN USER
export async function loginUser(
  identifier: string,
  password: string
): Promise<AuthResponse> {

  return apiRequest<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({
      username: identifier,
      password,
    }),
  });
}

// GET CURRENT USER
export async function getCurrentUser(
  token: string
): Promise<{ status: string; user: AuthUser }> {

  return apiRequest("/api/auth/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
