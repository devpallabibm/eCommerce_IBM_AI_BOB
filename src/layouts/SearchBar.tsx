import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Loader2, BookOpen } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import { bookService, BooksResponse } from '../services/bookService';
import { Book } from '../types';
import { formatCurrency } from '../utils/formatters';

export const SearchBar: React.FC<{
  onCloseMobile?: () => void;
  className?: string;
}> = ({ onCloseMobile, className }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const debouncedQuery = useDebounce(query, 250);
  const navigate = useNavigate();
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Live search effect
  useEffect(() => {
    if (debouncedQuery.trim().length >= 2) {
      setIsLoading(true);
      bookService
        .getBooks({ searchQuery: debouncedQuery, itemsPerPage: 5 })
        .then((res: BooksResponse) => {
          setResults(res.books);
          setIsOpen(true);
        })
        .finally(() => setIsLoading(false));
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [debouncedQuery]);

  // Handle outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSelectBook = (bookId: string) => {
    setIsOpen(false);
    setQuery('');
    onCloseMobile?.();
    navigate(`/books/${bookId}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      onCloseMobile?.();
      navigate(`/books?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div ref={searchContainerRef} className={`relative w-full ${className || ''}`}>
      <form onSubmit={handleSearchSubmit} className="relative flex items-center">
        <Search className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim().length >= 2 && setIsOpen(true)}
          placeholder="Search by title, author, genre, or ISBN..."
          className="w-full pl-10 pr-9 py-2 text-xs bg-stone-100/90 text-stone-900 placeholder-stone-400 rounded-full border border-stone-200/80 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-all outline-none"
        />

        {isLoading ? (
          <Loader2 className="w-3.5 h-3.5 text-stone-400 animate-spin absolute right-3.5" />
        ) : query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setResults([]);
              setIsOpen(false);
            }}
            className="absolute right-3.5 text-stone-400 hover:text-stone-700"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : null}
      </form>

      {/* Dropdown Live Preview */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-stone-200/80 overflow-hidden z-50 animate-slide-down">
          {results.length > 0 ? (
            <div className="p-2 divide-y divide-stone-100 max-h-80 overflow-y-auto">
              {results.map((book) => (
                <div
                  key={book.id}
                  onClick={() => handleSelectBook(book.id)}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-stone-50 cursor-pointer transition-colors"
                >
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-10 h-14 object-cover rounded shadow-xs shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-stone-900 truncate font-serif">
                      {book.title}
                    </p>
                    <p className="text-[11px] text-stone-500 truncate">{book.author}</p>
                    <span className="text-[10px] text-emerald-700 font-semibold">
                      {book.category}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-stone-800 shrink-0">
                    {formatCurrency(book.price)}
                  </span>
                </div>
              ))}

              <div className="p-2 text-center bg-stone-50">
                <button
                  onClick={handleSearchSubmit}
                  className="text-xs text-emerald-700 hover:underline font-bold"
                >
                  View all results for "{query}"
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-xs text-stone-500 flex flex-col items-center gap-2">
              <BookOpen className="w-6 h-6 text-stone-300" />
              <p>No books found matching "{query}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
