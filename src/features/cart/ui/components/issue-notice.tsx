import { describeIssue } from "@/features/cart/domain/quote";
import type { CartRowData } from "@/features/cart/ui/types/cart-row-data.types";
import type { CartItem } from "@/features/cart/domain/cart";

export function IssueNotice({ 
  row, 
  onQuantity
}: { 
  row: CartRowData; 
  onQuantity: (item: CartItem, quantity: number) => void 
}) {
  if (!row.issue) return null;

  const canAdjust = row.issue.code === "INSUFFICIENT_STOCK" && row.line.available > 0;
  
  return (
    <p role="alert" className="mt-1 text-micro text-destructive">
      {describeIssue(row.issue, row.line)}{" "}
      {canAdjust && (
        <button
          type="button"
          onClick={() => onQuantity(row.item, row.line.available)}
          className="font-bold underline"
        >
          Ajustar para {row.line.available}
        </button>
      )}
    </p>
  );
}