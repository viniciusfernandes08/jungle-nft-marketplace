export const cartKeys = {
  all: ["cart"] as const,
  scope: (scope: string) => [...cartKeys.all, scope] as const,
};