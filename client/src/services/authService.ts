export interface AdminUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: "admin" | "user";
  provider?: "local" | "google" | "github";
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: AdminUser;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:5000";

/**
 * Perform login using email and password
 */
export async function loginWithPassword(email: string, password: string): Promise<AuthResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Required for HttpOnly cookie
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Login API request failed:", error);
    return {
      success: false,
      message: "Unable to connect to authentication server. Please verify the backend is running.",
    };
  }
}

/**
 * Logout the current authenticated user and clear session cookie
 */
export async function logoutUser(): Promise<AuthResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Logout API request failed:", error);
    return {
      success: false,
      message: "Failed to logout session.",
    };
  }
}

/**
 * Fetch the currently logged-in user profile from session cookie
 */
export async function getCurrentUser(): Promise<AuthResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (res.status === 401 || res.status === 403) {
      return {
        success: false,
        message: "Not authenticated.",
      };
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("getCurrentUser API request failed:", error);
    return {
      success: false,
      message: "Server unreachable.",
    };
  }
}

/**
 * Returns OAuth redirect URLs
 */
export function getGoogleOAuthUrl(): string {
  return `${API_BASE_URL}/api/auth/google`;
}

export function getGitHubOAuthUrl(): string {
  return `${API_BASE_URL}/api/auth/github`;
}
