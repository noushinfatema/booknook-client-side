import { getTokenFromClient } from "./getTokenFromClient";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000" ;

export async function getAuthHeaders(): Promise<HeadersInit> {
  const token = await getTokenFromClient();

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}