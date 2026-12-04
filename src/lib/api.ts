import { authClient } from "./auth-client";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function getAuthHeaders(): Promise<HeadersInit> {
  const { data } = await authClient.token();
  return {
    "Content-Type": "application/json",
    ...(data?.token ? { Authorization: `Bearer ${data.token}` } : {}),
  };
}