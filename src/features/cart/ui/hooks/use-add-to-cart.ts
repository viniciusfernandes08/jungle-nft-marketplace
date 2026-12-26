import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCartScope } from "./use-cart-scope";
import type { CartItem } from "@/features/cart/domain/cart";
import { container } from "@/app/container";
import { cartKeys } from "@/features/cart/ui/constants/cart-keys";

export function useAddToCart() {
  const queryClient = useQueryClient();
  const scope = useCartScope();
  return useMutation({
    mutationFn: (item: CartItem) => container.cart.addItem(item),
    onSuccess: (cart) => queryClient.setQueryData(cartKeys.scope(scope ?? "guest"), cart),
  });
}