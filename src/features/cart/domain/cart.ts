export type CartItem = {
  nftId: string;
  editionId: string;
  quantity: number;
};

export type Cart = {
  items: CartItem[];
  couponCode?: string;
  updatedAt: string; // ISO
};

export const sameCartLine = (a: CartItem, b: CartItem) =>
  a.nftId === b.nftId && a.editionId === b.editionId;

