# Journal d'avancement

Journal libre (pas de checklist pré-remplie) : ce qui a été fait, les
décisions prises, les points en suspens. À mettre à jour après chaque commit
(voir `CLAUDE.md`).

## 2026-08-18 — Constitution du boilerplate

Dérivé du repo `husk-frontend` (Vite + React + shadcn/ui scaffoldé, écran
Login, client axios + intercepteur bearer token) : parties génériques
conservées, parties spécifiques à Husk retirées, puis complété pour servir de
socle réutilisable.

**Ajouté par rapport au scaffold d'origine :**

- Routing (`react-router-dom`) : `AuthContext` + `ProtectedRoute`,
  `LoginPage`/`HomePage` routées plutôt qu'un simple `useState` dans `App.tsx`.
- Intercepteur axios _response_ (401 → déconnexion automatique via
  `setUnauthorizedHandler`), en plus de l'intercepteur _request_ existant.
- Validation d'environnement (`src/lib/env.ts`, Zod) au chargement, pour
  échouer clairement si `VITE_API_URL` est absente plutôt que de retomber
  silencieusement sur l'origine de la page (piège observé sur husk-frontend).
- Tests : Vitest + React Testing Library, `src/test/render.tsx`
  (`renderWithProviders`), deux suites d'exemple (`utils.test.ts`,
  `LoginPage.test.tsx`).
- Prettier + husky/lint-staged (hook pre-commit : prettier + oxlint sur les
  fichiers stagés).
- CI GitHub Actions (`.github/workflows/ci.yml`) : lint, format:check,
  typecheck, test, build sur push/PR.
- `src/lib/api.ts` (mock Husk-spécifique) supprimé, remplacé par
  `src/lib/auth.ts` (appel réel `/auth/login` via `api()`) — le pattern mock
  reste documenté dans `CLAUDE.md` comme option temporaire par projet.
- `CLAUDE.md` et `README.md` réécrits en version générique avec une section
  « Contexte projet » à remplacer à chaque nouveau projet cloné.

**Vérifié :** `npm run lint`, `format:check`, `tsc -b`, `npm run test` (4
tests), `npm run build` passent tous.

**Points en suspens :**

- `.env.example` n'a pas pu être créé (règle de permission qui bloque
  l'écriture de fichiers `.env*` côté Claude Code) — à créer à la main avec
  au moins `VITE_API_URL=http://localhost:8000`.
- Pas de composant `ErrorBoundary` ni de config par défaut React Query
  (retry, staleTime) — à ajouter si un projet concret en a besoin.
- Pas de state manager global (Zustand/Redux) — volontairement absent tant
  qu'aucun projet réel n'en montre le besoin.
