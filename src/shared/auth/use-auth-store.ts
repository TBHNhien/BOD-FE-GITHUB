import { create } from "zustand";
import type { AuthUser } from "./auth.types";

export interface AuthRestoreError {
  statusCode: number;
  message: string;
}

interface AuthState {
  user: AuthUser | null;
  isInitialized: boolean;
  sessionEpoch: number;
  authError: AuthRestoreError | null;
  setUser: (user: AuthUser | null) => void;
  setLoading: () => void;
  setAuthError: (error: AuthRestoreError | null) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isInitialized: false,
  sessionEpoch: 0,
  authError: null,
  setUser: (user) =>
    set((s) => ({
      user,
      isInitialized: true,
      authError: null,
      sessionEpoch: s.sessionEpoch + 1,
    })),
  setLoading: () => set({ isInitialized: false, authError: null }),
  setAuthError: (authError) => set({ authError, isInitialized: true }),
  clearAuth: () =>
    set((s) => ({
      user: null,
      isInitialized: true,
      authError: null,
      sessionEpoch: s.sessionEpoch + 1,
    })),
}));
