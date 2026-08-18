# Boilerplate React — Vite + shadcn/ui

Ce repo est un socle de démarrage générique, pensé pour être cloné en début
de projet et pour permettre une reprise rapide par Claude Code. Voir
`README.md` pour la présentation complète de la stack et de l'architecture.

## Stack

- Vite + React (SPA) + TypeScript
- Tailwind v4 + shadcn/ui pour les composants (`components.json`, préréglage Nova)
- react-hook-form + Zod pour la validation de formulaire
- @tanstack/react-query pour toute donnée serveur (queries/mutations)
- axios pour les appels HTTP, via le wrapper `src/lib/http.ts`
- react-router-dom, avec `AuthContext` (`src/context/AuthContext.tsx`) et
  `ProtectedRoute` (`src/routes/ProtectedRoute.tsx`)
- Vitest + React Testing Library pour les tests
- Prettier + oxlint + husky/lint-staged (hook pre-commit)

## Convention permanente — pattern d'appel API

Tout appel réseau suit le pattern à deux niveaux illustré par
`src/lib/health.ts` + `src/hooks/useHealth.ts` :

1. `src/lib/<domaine>.ts` expose des fonctions typées qui appellent `api()`
   (le client axios de `src/lib/http.ts`).
2. `src/hooks/use<Nom>.ts` enveloppe ces fonctions dans `useQuery`/`useMutation`.

Les composants n'appellent jamais axios ou `api()` directement — toujours via
un hook. Si le backend d'un projet donné n'est pas encore accessible, adapter
temporairement le fichier `lib/<domaine>.ts` pour retourner des données
fictives plausibles (mêmes signatures, éventuellement un délai simulé) plutôt
que de bloquer sur son absence — les hooks et les écrans n'ont pas à changer
le jour où le vrai backend est branché.

## Convention permanente — suivi d'avancement

Après chaque commit, mettre à jour `PROGRESS.md` (journal libre, pas de
checklist pré-remplie) : ce qui a été fait, les décisions prises, les points
en suspens. Objectif : qu'une future session Claude Code (ou une autre
personne) reprenne le contexte en une lecture, sans avoir à reconstituer
l'historique depuis `git log`.

## Variables d'environnement

`VITE_API_URL` (obligatoire) — base URL du backend, validée par
`src/lib/env.ts` au démarrage. Voir `.env.example`. Claude Code ne doit pas
essayer de créer/modifier les fichiers `.env*` : ils sont généralement
bloqués par les règles de permission (protection contre les fuites de
secrets) — laisser l'utilisateur les créer lui-même.

## Démarrer un nouveau projet à partir de ce boilerplate

1. Cloner ce repo, renommer dans `package.json` / `index.html` / le remote git.
2. **Remplacer entièrement la section « Contexte projet » ci-dessous** par le
   contexte réel du nouveau projet : objectif, stack spécifique, contraintes,
   contrat de données, backend (réel ou mocké), écrans à construire...
3. Écrire un `SPEC.md` séparé si le projet a une spec dédiée (pattern déjà
   utilisé sur les projets Husk : objectif, contrat de données, écrans à
   construire — CLAUDE.md y renvoie plutôt que de dupliquer le contenu).
4. Créer `.env` à partir de `.env.example`.
5. Adapter `src/lib/auth.ts` au contrat d'auth réel une fois connu.
6. Remplacer `src/pages/HomePage.tsx` (placeholder) par les écrans réels.

## Contexte projet

<!--
À remplacer entièrement pour chaque nouveau projet cloné depuis ce
boilerplate : objectif du produit, backend utilisé, contrat de données,
écrans à construire, contraintes spécifiques, etc.
-->

Ce repo est actuellement le boilerplate lui-même — pas encore spécialisé pour
un projet particulier.
