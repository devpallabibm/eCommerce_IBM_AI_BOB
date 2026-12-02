import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Share2,
  CheckCircle2,
  ShieldCheck,
  Truck,
  RotateCcw,
  BookOpen,
  Award,
} from 'lucide-react';
import { Book, Review } from '../types';
import { bookService } from '../services/bookService';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency, calculateSavings } from '../utils/formatters';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Rating } from '../components/common/Rating';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { QuantitySelector } from '../components/common/QuantitySelector';
import { BookDetailsSkeleton } from '../components/common/Skeleton';
import { BookReviews } from '../components/book/BookReviews';
import { BookCard } from '../components/book/BookCard';
import { EmptyState } from '../components/common/EmptyState';

export const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [relatedBooks, setRelatedBooks] = useState<Book[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedFormat, setSelectedFormat] = useState<string>('Hardcover');
  const [quantity, setQuantity] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { success } = useToast();

  useEffect(() => {
    if (!id) return;
    setIsLoading(true);

    const loadBookDetails = async () => {
      try {
        const fetchedBook = await bookService.getBookById(id);
        if (fetchedBook) {
          setBook(fetchedBook);
          setSelectedImage(fetchedBook.coverImage);
          setSelectedFormat(fetchedBook.format);

          const [revs, related] = await Promise.all([
            bookService.getReviewsByBookId(id),
            bookService.getRelatedBooks(fetchedBook.category, id),
          ]);
          setReviews(revs);
          setRelatedBooks(related);
        } else {
          setBook(null);
        }
      } catch (err) {
        console.error('Error fetching book details:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadBookDetails();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (isLoading) {
    return (
      <div className="py-6">
        <BookDetailsSkeleton />
      </div>
    );
  }

  if (!book) {
    return (
      <EmptyState
        type="general"
        title="Book not found"
        description="The book you are looking for may have been moved, archived, or is temporarily unavailable."
        actionText="Browse Available Books"
        actionLink="/books"
      />
    );
  }

  const isWishlisted = isInWishlist(book.id);
  const savings = calculateSavings(book.price, book.originalPrice);
  const allImages = [book.coverImage, ...(book.secondaryImages || [])];
  const formats = ['Hardcover', 'Paperback', 'E-Book', 'Audiobook'];

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: book.title,
        text: `Check out "${book.title}" by ${book.author} on BookHaven!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      success('Link Copied', 'Book link copied to your clipboard.');
    }
  };

  return (
    <div className="space-y-12">
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Books', path: '/books' },
          { label: book.category, path: `/books?category=${encodeURIComponent(book.category)}` },
          { label: book.title },
        ]}
      />

      {/* Main Showcase Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Left Column: Image Gallery */}
        <div className="md:col-span-5 flex flex-col space-y-4">
          <div className="relative aspect-[2/3] w-full max-w-md mx-auto rounded-2xl overflow-hidden bg-stone-100 shadow-book-3d border border-stone-200">
            <img
              src={selectedImage}
              alt={book.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
            {book.discountPercentage && (
              <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow">
                Save {book.discountPercentage}%
              </span>
            )}
          </div>

          {/* Secondary Thumbnails */}
          {allImages.length > 1 && (
            <div className="flex items-center justify-center gap-3">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === img
                      ? 'border-emerald-600 ring-2 ring-emerald-200'
                      : 'border-stone-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Book Details & Actions */}
        <div className="md:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="emerald">{book.category}</Badge>
              {book.isBestseller && <Badge variant="amber">Bestseller</Badge>}
              {book.isNewArrival && <Badge variant="blue">New Release</Badge>}
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-stone-900 font-serif leading-tight">
              {book.title}
            </h1>

            <p className="text-sm text-stone-600">
              By{' '}
              <Link
                to={`/books?search=${encodeURIComponent(book.author)}`}
                className="font-bold text-stone-900 hover:text-emerald-700 underline"
              >
                {book.author}
              </Link>
            </p>

            <div className="flex items-center gap-3 pt-1">
              <Rating value={book.rating} count={book.reviewCount} size="md" showNumber />
              <span className="text-xs text-stone-400">•</span>
              <span className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> In Stock ({book.stockCount} copies left)
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-baseline justify-between">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-stone-900 font-serif">
                {formatCurrency(book.price)}
              </span>
              {book.originalPrice && (
                <span className="text-base text-stone-400 line-through">
                  {formatCurrency(book.originalPrice)}
                </span>
              )}
              {savings > 0 && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  You Save {formatCurrency(savings)}
                </span>
              )}
            </div>
            <button
              onClick={handleShare}
              className="text-stone-400 hover:text-stone-700 p-2 rounded-lg hover:bg-stone-200 transition-colors"
              aria-label="Share book"
              title="Share Book"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Format Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
              Select Book Edition:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {formats.map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setSelectedFormat(fmt)}
                  className={`p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                    selectedFormat === fmt
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-600 shadow-xs'
                      : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                  }`}
                >
                  <span className="block">{fmt}</span>
                  <span className="text-[10px] text-stone-400 font-normal">
                    {fmt === 'Audiobook' ? 'Instant Download' : 'Physical Print'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selector & Add to Bag */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <QuantitySelector
              quantity={quantity}
              onChange={setQuantity}
              max={book.stockCount || 10}
              size="lg"
            />

            <Button
              variant="primary"
              size="lg"
              className="flex-1 justify-center shadow-md font-bold text-base"
              onClick={() => addToCart(book, quantity, selectedFormat)}
              leftIcon={<ShoppingBag className="w-5 h-5" />}
            >
              Add to Shopping Bag
            </Button>

            <button
              onClick={() => toggleWishlist(book)}
              className={`p-3.5 rounded-xl border flex items-center justify-center transition-colors ${
                isWishlisted
                  ? 'border-rose-300 bg-rose-50 text-rose-600'
                  : 'border-stone-200 bg-white text-stone-500 hover:text-rose-600 hover:border-stone-300'
              }`}
              aria-label="Toggle wishlist"
              title="Add to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
            </button>
          </div>

          {/* Description */}
          <div className="space-y-2 pt-2 border-t border-stone-200">
            <h3 className="text-sm font-bold text-stone-900 font-serif uppercase tracking-wider">
              Synopsis & Overview
            </h3>
            <div className="text-xs sm:text-sm text-stone-700 leading-relaxed whitespace-pre-line">
              {book.longDescription || book.description}
            </div>
          </div>

          {/* Book Technical Metadata Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-stone-100/80 text-xs">
            <div>
              <p className="text-stone-400">ISBN-13</p>
              <p className="font-mono font-bold text-stone-800">{book.isbn}</p>
            </div>
            <div>
              <p className="text-stone-400">Pages</p>
              <p className="font-bold text-stone-800">{book.pages} pages</p>
            </div>
            <div>
              <p className="text-stone-400">Publisher</p>
              <p className="font-bold text-stone-800 truncate">{book.publisher}</p>
            </div>
            <div>
              <p className="text-stone-400">Language</p>
              <p className="font-bold text-stone-800">{book.language}</p>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-stone-600">
            <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-stone-200">
              <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Fast Tracked Courier</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-stone-200">
              <RotateCcw className="w-4 h-4 text-blue-600 shrink-0" />
              <span>30-Day Easy Returns</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-stone-200">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Publisher Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="pt-10 border-t border-stone-200">
        <BookReviews
          bookId={book.id}
          initialReviews={reviews}
          overallRating={book.rating}
          totalReviewCount={book.reviewCount}
        />
      </section>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <section className="pt-10 border-t border-stone-200 space-y-6">
          <div>
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
              Similar Reads
            </span>
            <h2 className="text-2xl font-bold text-stone-900 font-serif mt-1">
              You Might Also Enjoy
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedBooks.map((relBook) => (
              <BookCard key={relBook.id} book={relBook} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
