import type { AuthRepository } from '@/features/auth/domain/auth-repository';
import type { TokenStore } from '@/features/auth/domain/token-store';
import { type LoginInput, type Session } from '@/features/auth/domain/session';

export const makeLoginUseCase =
  (repo: AuthRepository, tokens: TokenStore) =>
  async (input: LoginInput): Promise<Session> => {
    const { session, token } = await repo.login(input);
    tokens.set(token);
    return session;
  };