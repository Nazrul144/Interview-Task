export interface User {
  id: number;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
  profile_picture: string | null;
  created_at: string;
}


export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface ApiError {
  detail: string;
}