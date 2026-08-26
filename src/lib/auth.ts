import { LoginRequest, TokenResponse, User } from "../../types/api";
import { apiRequest } from "./api";

export interface RegisterRequest {
  full_name: string;
  email: string;
  password: string;
  role: string;
}

export interface RegisterResponse {
  id: number;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
  profile_picture: string | null;
  created_at: string;
}

export async function loginUser(
  payload: LoginRequest
): Promise<TokenResponse> {
  const data = await apiRequest<TokenResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  localStorage.setItem("token", data.access_token);
  localStorage.setItem("user", JSON.stringify(data.user));

  return data;
}

export async function registerUser(
  payload: RegisterRequest
): Promise<RegisterResponse> {
  return await apiRequest<RegisterResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getCurrentUserFromAPI(): Promise<User> {
  const user = await apiRequest<User>("/auth/me", {
    method: "GET",
  });

  localStorage.setItem("user", JSON.stringify(user));

  return user;
}

export async function getAllUsers(): Promise<User[]> {
  return await apiRequest<User[]>("/auth/users", {
    method: "GET",
  });
}

export async function deactivateUser(userId: number) {
  return await apiRequest(`/auth/users/${userId}/deactivate`, {
    method: "PATCH",
  });
}


export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;

  const user = localStorage.getItem("user");

  if (!user) return null;

  try {
    return JSON.parse(user);
  } catch {
    return null;
  }
}

export function getRedirectPath(user: User): string {
  if (user.role === "admin") {
    return "/admin/dashboard";
  }

  return "/user/dashboard";
}


export async function uploadProfilePicture(file: File): Promise<User> {
  const token = localStorage.getItem("token");

  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/me/profile-picture`,
    {
      method: "POST",
      headers: {
        ...(token && {
          Authorization: `Bearer ${token}`,
        }),
      },
      body: formData,
    }
  );

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.detail || "Failed to upload profile picture");
  }

  const data: User = await res.json();

  localStorage.setItem("user", JSON.stringify(data));

  return data;
}






export function logoutUser() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}