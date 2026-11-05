import type { AuthRepository } from "@/features/auth/domain/auth-repository";
import type { TokenStore } from "@/features/auth/domain/token-store";

export const makeLogoutUseCase = (repo: AuthRepository, tokens: TokenStore) => async (): Promise<void> => {
  try {
    await repo.logout();
  } catch {
  } finally {
    tokens.clear();
  }
};