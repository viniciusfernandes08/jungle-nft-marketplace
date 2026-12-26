import type { CartItem } from "@/features/cart/domain/cart";
import { type QuoteIssue, type QuoteLine } from "@/features/cart/domain/quote";

export type CartRowData = { item: CartItem; line: QuoteLine; issue?: QuoteIssue };