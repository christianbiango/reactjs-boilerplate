// Exemple d'appel réel suivant la convention lib → hook (voir src/lib/health.ts).
// Si le backend n'est pas encore prêt, remplacer temporairement le corps par
// une donnée fictive + un délai simulé, en gardant la même signature — les
// écrans qui consomment ce fichier n'ont pas à changer.

import { api } from "@/lib/http";

export interface LoginResponse {
  token: string;
}

export const login = async (email: string, password: string) =>
  await api<LoginResponse>("/auth/login", {
    method: "POST",
    data: { email, password },
  });
