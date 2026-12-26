import { cartKeys } from "@/features/cart/ui/constants/cart-keys";
import { useCartScope } from "./use-cart-scope";

export function useCartKey() {
  return cartKeys.scope(useCartScope() ?? "guest");
}