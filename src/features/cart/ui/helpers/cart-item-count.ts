import type { Cart } from "../../domain/cart";

export const cartItemCount = (cart: Cart | undefined): number =>
  cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;