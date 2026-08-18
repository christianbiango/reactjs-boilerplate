// Valide les variables d'environnement au chargement du module, pour échouer
// tôt et clairement plutôt que de laisser un axios sans baseURL retomber
// silencieusement sur l'origine de la page (piège classique en dev).

import { z } from "zod";

const envSchema = z.object({
  VITE_API_URL: z.string().url(),
});

export const env = envSchema.parse(import.meta.env);
