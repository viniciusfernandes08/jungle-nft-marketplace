import { useSession } from "@/features/auth/ui/hooks/use-session";

export function useCartScope(): string | null {
  const { data: session } = useSession();
  if (session === undefined) return null;
  return session?.user.id ?? "guest";
}