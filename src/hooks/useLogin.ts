import { useMutation } from "@tanstack/react-query";
import { login } from "@/lib/auth";
import { useAuth } from "@/context/AuthContext";

interface LoginInput {
  email: string;
  password: string;
}

export function useLogin() {
  const { login: setAuthToken } = useAuth();

  return useMutation({
    mutationFn: ({ email, password }: LoginInput) => login(email, password),
    onSuccess: ({ token }) => {
      setAuthToken(token);
    },
  });
}
