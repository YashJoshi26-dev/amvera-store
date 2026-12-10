import { create } from "zustand";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "user" | "admin";
};

type Status = "loading" | "authed" | "guest";

type RegisterInput = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

type AuthState = {
  status: Status;
  user: AuthUser | null;
  refresh: () => Promise<void>;
  login: (input: { email: string; password: string }) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => Promise<void>;
};

async function post<T>(url: string, body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error ?? "Something went wrong. Please try again.");
  }
  return data as T;
}

export const useAuth = create<AuthState>((set) => ({
  status: "loading",
  user: null,

  refresh: async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (!res.ok) throw new Error("guest");
      const { user } = (await res.json()) as { user: AuthUser };
      set({ status: "authed", user });
    } catch {
      set({ status: "guest", user: null });
    }
  },

  login: async (input) => {
    const { user } = await post<{ user: AuthUser }>("/api/auth/login", input);
    set({ status: "authed", user });
  },

  register: async (input) => {
    const { user } = await post<{ user: AuthUser }>("/api/auth/register", input);
    set({ status: "authed", user });
  },

  logout: async () => {
    await post("/api/auth/logout");
    set({ status: "guest", user: null });
  },
}));