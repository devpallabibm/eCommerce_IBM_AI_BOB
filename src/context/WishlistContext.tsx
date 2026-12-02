import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Book } from '../types';
import { useToast } from './ToastContext';

interface WishlistContextType {
  wishlist: Book[];
  isInWishlist: (bookId: string) => boolean;
  toggleWishlist: (book: Book) => void;
  removeFromWishlist: (bookId: string) => void;
  clearWishlist: () => void;
}

const WISHLIST_STORAGE_KEY = 'bookhaven_wishlist_items';

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { success, info } = useToast();
  const [wishlist, setWishlist] = useState<Book[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const isInWishlist = useCallback(
    (bookId: string) => {
      return wishlist.some((item) => item.id === bookId);
    },
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (book: Book) => {
      setWishlist((prev) => {
        const exists = prev.some((item) => item.id === book.id);
        if (exists) {
          info('Removed from Wishlist', `"${book.title}" was removed from your saved books.`);
          return prev.filter((item) => item.id !== book.id);
        } else {
          success('Saved to Wishlist', `"${book.title}" was added to your reading wishlist.`);
          return [...prev, book];
        }
      });
    },
    [success, info]
  );

  const removeFromWishlist = useCallback(
    (bookId: string) => {
      setWishlist((prev) => prev.filter((item) => item.id !== bookId));
    },
    []
  );

  const clearWishlist = useCallback(() => {
    setWishlist([]);
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
