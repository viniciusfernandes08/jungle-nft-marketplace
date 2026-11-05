import { isDomainError } from "@/shared/domain/errors";
import type { AuthRepository } from "@/features/auth/domain/auth-repository";
import { isSessionExpired, type Session } from "@/features/auth/domain/session";
import type { TokenStore } from "@/features/auth/domain/token-store";

/**
 * Recupera a sessão após refresh. Sem token ou com sessão vencida/inválida, devolve null
 * (e descarta o token). Falhas transitórias são propagadas para o usuário tentar de novo.
 */
export const makeRestoreSessionUseCase =
  (repo: AuthRepository, tokens: TokenStore) =>
  async (signal?: AbortSignal): Promise<Session | null> => {
    if (!tokens.get()) return null;
    try {
      const session = await repo.getSession(signal);
      if (isSessionExpired(session)) {
        tokens.clear();
        return null;
      }
      return session;
    } catch (error) {
      if (isDomainError(error) && (error.kind === "unauthorized" || error.kind === "session_expired")) {
        tokens.clear();
        return null;
      }
      throw error;
    }
  };