import { useQuery } from "@tanstack/react-query";
import { container } from "@/app/container";
import { cartItemCount } from "@/features/cart/ui/helpers/cart-item-count";
import { useCartScope } from "./use-cart-scope";
import { cartKeys } from "@/features/cart/ui/constants/cart-keys";

export function useCart() {
  const scope = useCartScope();
  return useQuery({
    queryKey: cartKeys.scope(scope ?? "pending"),
    queryFn: ({ signal }) => container.cart.get(signal),
    enabled: scope !== null,
  });
}

export function useCartCount(): number {
  return cartItemCount(useCart().data);
}
