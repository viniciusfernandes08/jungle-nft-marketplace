import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCartKey } from "./use-cart-mutations";
import { container } from "@/app/container";

export function useRemoveCoupon() {
  const queryClient = useQueryClient();
  const key = useCartKey();
  return useMutation({
    mutationFn: () => container.cart.setCoupon(undefined),
    onSuccess: (cart) => queryClient.setQueryData(key, cart),
  });
}