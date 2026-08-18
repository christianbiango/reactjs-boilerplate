# React Boilerplate

Socle de démarrage pour SPA React : à cloner pour un nouveau projet, ou à
utiliser tel quel pour une reprise rapide par Claude Code (voir `CLAUDE.md`).

## Stack

- Vite + React + TypeScript
- Tailwind v4 + [shadcn/ui](https://ui.shadcn.com) (préréglage Nova)
- react-hook-form + Zod pour les formulaires
- @tanstack/react-query pour les données serveur (queries/mutations)
- axios pour les appels HTTP (intercepteurs bearer token + gestion 401)
- react-router-dom, avec `AuthContext` + `ProtectedRoute`
- Vitest + React Testing Library pour les tests
- Prettier + oxlint + husky/lint-staged
- GitHub Actions (`.github/workflows/ci.yml`) : lint, format, typecheck, tests, build

## Démarrage

```bash
npm install
cp .env.example .env   # puis éditer VITE_API_URL
npm run dev
```

`VITE_API_URL` est obligatoire et validée au démarrage par `src/lib/env.ts`
(échec explicite si absente/invalide, plutôt qu'un axios qui retombe
silencieusement sur l'origine de la page).

## Scripts

| Commande               | Effet                                 |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Serveur de développement              |
| `npm run build`        | Typecheck + build de production       |
| `npm run test`         | Tests (Vitest, une passe)             |
| `npm run test:watch`   | Tests en mode watch                   |
| `npm run lint`         | oxlint                                |
| `npm run format`       | Prettier — réécrit les fichiers       |
| `npm run format:check` | Prettier — vérifie sans modifier (CI) |

## Architecture

- `src/lib/http.ts` — client axios central (`api()`), intercepteur request
  (bearer token depuis localStorage) et intercepteur response (401 →
  déconnexion automatique via `AuthContext`).
- `src/lib/env.ts` — validation Zod des variables d'environnement.
- `src/context/AuthContext.tsx` — état d'auth global (`token`,
  `isAuthenticated`, `login`, `logout`).
- `src/routes/ProtectedRoute.tsx` — garde de route, redirige vers `/login`
  si non authentifié.
- `src/pages/` — écrans (`LoginPage`, `HomePage` en placeholder à remplacer).
- `src/components/ui/` — composants shadcn/ui.

### Convention d'appel API : lib → hook

Chaque domaine de données suit le même pattern à deux niveaux, illustré par
`src/lib/health.ts` + `src/hooks/useHealth.ts` :

```ts
// src/lib/<domaine>.ts — appelle le client axios, typé
export const fetchJob = async (id: string) =>
  await api<Job>(`/jobs/${id}`, { method: "GET" });
```

```ts
// src/hooks/use<Nom>.ts — enveloppe dans useQuery/useMutation
export function useFetchJob(id: string) {
  return useQuery<Job, Error>({
    queryKey: ["job", id],
    queryFn: () => fetchJob(id),
  });
}
```

Les composants n'appellent jamais axios/l'API directement — toujours via un
hook. Si le backend n'est pas encore prêt, le fichier `lib/<domaine>.ts` peut
temporairement retourner des données fictives (mêmes signatures) sans que les
écrans ni les hooks n'aient à changer.

## Tests

`src/test/render.tsx` fournit `renderWithProviders`, qui enveloppe un
composant avec les vrais providers de l'app (React Query, Auth, routeur) pour
tester des écrans sans tout redéfinir à chaque fois.

## Démarrer un nouveau projet à partir de ce boilerplate

1. Cloner ce repo, renommer dans `package.json` / `index.html` / le remote git.
2. Remplacer la section « Contexte projet » de `CLAUDE.md` par le contexte
   réel du nouveau projet.
3. Créer `.env` à partir de `.env.example`.
4. Adapter `src/lib/auth.ts` au contrat d'auth réel du backend.
5. Remplacer `HomePage` par les écrans réels.
