import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCartKey } from "./use-cart-mutations";
import { container } from "@/app/container";

export function useApplyCoupon() {
  const queryClient = useQueryClient();
  const key = useCartKey();
  return useMutation({
    mutationFn: (code: string) => container.quote.applyCoupon(code),
    onSuccess: ({ status }) => {
      if (status === "applied") void queryClient.invalidateQueries({ queryKey: key });
    },
  });
}