import { Book } from './book';

export interface CartItem {
  book: Book;
  quantity: number;
  selectedFormat: string;
}

export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minPurchaseAmount?: number;
  description: string;
}

export interface CartSummary {
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  appliedPromo?: PromoCode | null;
  itemsCount: number;
  qualifiesForFreeShipping: boolean;
  amountNeededForFreeShipping: number;
}
