import type { AuthRepository } from '@/features/auth/domain/auth-repository';
import type { TokenStore } from '@/features/auth/domain/token-store';
import { type RegisterInput, type Session } from '@/features/auth/domain/session';

export const makeRegisterUseCase =
  (repo: AuthRepository, tokens: TokenStore) =>
  async (input: RegisterInput): Promise<Session> => {
    const { session, token } = await repo.register(input);
    tokens.set(token);
    return session;
  };