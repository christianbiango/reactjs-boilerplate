// Client HTTP (axios) — point d'entrée unique pour tous les appels réseau.
// Convention du boilerplate : src/lib/<domaine>.ts expose des fonctions qui
// appellent `api()` ; src/hooks/use<Nom>.ts les enveloppe dans useQuery/useMutation.
// Voir src/lib/health.ts + src/hooks/useHealth.ts pour un exemple complet.

import axios from "axios";
import { env } from "@/lib/env";

export const TOKEN_STORAGE_KEY = "auth_token";

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

type UnauthorizedHandler = () => void;
let unauthorizedHandler: UnauthorizedHandler | null = null;

// Permet à AuthProvider de s'enregistrer sans que ce module (hors React)
// n'ait besoin de connaître React ou le contexte d'auth.
export function setUnauthorizedHandler(
  handler: UnauthorizedHandler | null
): void {
  unauthorizedHandler = handler;
}

const axiosInstance = axios.create({
  baseURL: env.VITE_API_URL,
});

axiosInstance.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      unauthorizedHandler?.();
    }
    return Promise.reject(error);
  }
);

export const api = async <T = unknown>(
  url: string,
  config?: Parameters<typeof axiosInstance.request>[0]
): Promise<T> => {
  const response = await axiosInstance.request<T>({ url, ...config });
  return response.data;
};
