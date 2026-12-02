import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { Book, CartItem, CartSummary, PromoCode } from '../types';
import { useToast } from './ToastContext';
import { orderService } from '../services/orderService';

interface CartContextType {
  items: CartItem[];
  summary: CartSummary;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (book: Book, quantity?: number, selectedFormat?: string) => void;
  updateQuantity: (bookId: string, quantity: number, selectedFormat?: string) => void;
  removeFromCart: (bookId: string, selectedFormat?: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => Promise<{ success: boolean; message: string }>;
  removePromoCode: () => void;
}

const FREE_SHIPPING_THRESHOLD = 50.0;
const STANDARD_SHIPPING_FEE = 4.99;
const TAX_RATE = 0.08; // 8% estimated sales tax
const CART_STORAGE_KEY = 'bookhaven_cart_items';
const PROMO_STORAGE_KEY = 'bookhaven_applied_promo';

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { success, error, info } = useToast();
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Initialize cart from localStorage
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(() => {
    try {
      const saved = localStorage.getItem(PROMO_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (appliedPromo) {
      localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(appliedPromo));
    } else {
      localStorage.removeItem(PROMO_STORAGE_KEY);
    }
  }, [appliedPromo]);

  // Add Item to Cart
  const addToCart = useCallback(
    (book: Book, quantity: number = 1, selectedFormat?: string) => {
      const format = selectedFormat || book.format;
      
      setItems((prevItems) => {
        const existingIndex = prevItems.findIndex(
          (item) => item.book.id === book.id && item.selectedFormat === format
        );

        if (existingIndex > -1) {
          const updated = [...prevItems];
          const newQty = updated[existingIndex].quantity + quantity;
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: Math.min(newQty, book.stockCount || 99),
          };
          return updated;
        }

        return [...prevItems, { book, quantity, selectedFormat: format }];
      });

      success('Added to Cart', `"${book.title}" (${format}) has been added to your bag.`);
    },
    [success]
  );

  // Update item quantity
  const updateQuantity = useCallback(
    (bookId: string, quantity: number, selectedFormat?: string) => {
      if (quantity <= 0) {
        removeFromCart(bookId, selectedFormat);
        return;
      }

      setItems((prevItems) =>
        prevItems.map((item) => {
          if (
            item.book.id === bookId &&
            (!selectedFormat || item.selectedFormat === selectedFormat)
          ) {
            return { ...item, quantity: Math.min(quantity, item.book.stockCount || 99) };
          }
          return item;
        })
      );
    },
    []
  );

  // Remove Item from Cart
  const removeFromCart = useCallback(
    (bookId: string, selectedFormat?: string) => {
      setItems((prevItems) => {
        const removed = prevItems.find(
          (item) =>
            item.book.id === bookId &&
            (!selectedFormat || item.selectedFormat === selectedFormat)
        );
        if (removed) {
          info('Removed from Cart', `"${removed.book.title}" was removed.`);
        }
        return prevItems.filter(
          (item) =>
            !(
              item.book.id === bookId &&
              (!selectedFormat || item.selectedFormat === selectedFormat)
            )
        );
      });
    },
    [info]
  );

  // Clear entire Cart
  const clearCart = useCallback(() => {
    setItems([]);
    setAppliedPromo(null);
  }, []);

  // Apply Promo Code
  const applyPromoCode = useCallback(
    async (code: string) => {
      const subtotal = items.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
      const res = await orderService.validatePromo(code, subtotal);

      if (res.valid && res.promo) {
        setAppliedPromo(res.promo);
        success('Promo Applied', res.message);
        return { success: true, message: res.message };
      } else {
        error('Promo Error', res.message);
        return { success: false, message: res.message };
      }
    },
    [items, success, error]
  );

  // Remove Promo Code
  const removePromoCode = useCallback(() => {
    setAppliedPromo(null);
    info('Promo Code Removed');
  }, [info]);

  // Calculate Summary dynamically
  const summary: CartSummary = useMemo(() => {
    const itemsCount = items.reduce((count, item) => count + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.book.price * item.quantity, 0);

    let discount = 0;
    if (appliedPromo) {
      if (appliedPromo.discountType === 'percentage') {
        discount = (subtotal * appliedPromo.discountValue) / 100;
      } else {
        discount = Math.min(appliedPromo.discountValue, subtotal);
      }
    }

    const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
    const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const shipping = subtotal > 0 ? (qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_FEE) : 0;
    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = taxableAmount * TAX_RATE;
    const total = Math.max(0, subtotal - discount + shipping + tax);

    return {
      subtotal,
      discount,
      tax,
      shipping,
      total,
      appliedPromo,
      itemsCount,
      qualifiesForFreeShipping,
      amountNeededForFreeShipping,
    };
  }, [items, appliedPromo]);

  return (
    <CartContext.Provider
      value={{
        items,
        summary,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyPromoCode,
        removePromoCode,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
