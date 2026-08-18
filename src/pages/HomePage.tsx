import { useAuth } from "@/context/AuthContext";
import { useHealth } from "@/hooks/useHealth";

export function HomePage() {
  const { logout } = useAuth();
  const health = useHealth();

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-2xl font-semibold">Connecté</h1>
      <p className="text-muted-foreground text-sm">
        Page d'accueil placeholder — à remplacer par les écrans réels du projet.
      </p>
      <p className="text-muted-foreground text-xs">
        Statut backend (/health) :{" "}
        {health.isLoading
          ? "vérification..."
          : health.isError
            ? "injoignable"
            : health.data?.status}
      </p>
      <button type="button" className="text-sm underline" onClick={logout}>
        Se déconnecter
      </button>
    </div>
  );
}
