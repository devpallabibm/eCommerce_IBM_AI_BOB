import React, { useState } from 'react';
import { ThumbsUp, CheckCircle, MessageSquarePlus, Star } from 'lucide-react';
import { Review } from '../../types';
import { Rating } from '../common/Rating';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Modal } from '../common/Modal';
import { useToast } from '../../context/ToastContext';
import { bookService } from '../../services/bookService';

export interface BookReviewsProps {
  bookId: string;
  initialReviews: Review[];
  overallRating: number;
  totalReviewCount: number;
}

export const BookReviews: React.FC<BookReviewsProps> = ({
  bookId,
  initialReviews,
  overallRating,
  totalReviewCount,
}) => {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [userName, setUserName] = useState('');
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});
  const { success, warning } = useToast();

  const handleVoteHelpful = (reviewId: string) => {
    if (helpfulVotes[reviewId]) {
      warning('Already voted', 'You have already marked this review as helpful.');
      return;
    }

    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, likesCount: r.likesCount + 1 } : r))
    );
    setHelpfulVotes((prev) => ({ ...prev, [reviewId]: true }));
    success('Thank you!', 'Your feedback has been recorded.');
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !title.trim() || !comment.trim()) {
      warning('Incomplete form', 'Please fill out all fields before submitting your review.');
      return;
    }

    setIsSubmitting(true);
    try {
      const added = await bookService.addReview(bookId, {
        userName,
        rating: newRating,
        title,
        comment,
      });

      setReviews((prev) => [added, ...prev]);
      success('Review Published', 'Thank you for sharing your thoughts with fellow book lovers!');
      setIsWriteModalOpen(false);
      setUserName('');
      setTitle('');
      setComment('');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Mock distribution percentages
  const ratingDistribution = [
    { stars: 5, pct: 78, count: Math.round(totalReviewCount * 0.78) },
    { stars: 4, pct: 15, count: Math.round(totalReviewCount * 0.15) },
    { stars: 3, pct: 4, count: Math.round(totalReviewCount * 0.04) },
    { stars: 2, pct: 2, count: Math.round(totalReviewCount * 0.02) },
    { stars: 1, pct: 1, count: Math.round(totalReviewCount * 0.01) },
  ];

  return (
    <div className="space-y-8">
      {/* Header Breakdown Box */}
      <div className="bg-stone-50 rounded-2xl p-6 sm:p-8 border border-stone-200/80">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Big Score */}
          <div className="md:col-span-4 text-center md:text-left flex flex-col items-center md:items-start space-y-2 border-b md:border-b-0 md:border-r border-stone-200 pb-6 md:pb-0 md:pr-6">
            <span className="text-5xl font-black text-stone-900 font-serif">
              {overallRating.toFixed(1)}
            </span>
            <Rating value={overallRating} size="lg" />
            <p className="text-xs text-stone-500">
              Based on {totalReviewCount.toLocaleString()} verified reader reviews
            </p>
            <div className="pt-2 w-full sm:w-auto">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsWriteModalOpen(true)}
                leftIcon={<MessageSquarePlus className="w-4 h-4" />}
                className="w-full"
              >
                Write a Review
              </Button>
            </div>
          </div>

          {/* Progress Bars */}
          <div className="md:col-span-8 space-y-2">
            {ratingDistribution.map((item) => (
              <div key={item.stars} className="flex items-center gap-3 text-xs">
                <div className="w-12 font-medium text-stone-700 flex items-center gap-1">
                  <span>{item.stars}</span>
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                </div>
                <div className="flex-1 h-2.5 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-500"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
                <span className="w-10 text-stone-400 text-right">{item.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Review List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-stone-900 font-serif">
          Customer Reviews ({reviews.length})
        </h3>

        <div className="divide-y divide-stone-200/80">
          {reviews.map((rev) => (
            <div key={rev.id} className="py-5 space-y-2.5 animate-fade-in">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.userAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100'}
                    alt={rev.userName}
                    className="w-9 h-9 rounded-full object-cover border border-stone-200"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">{rev.userName}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Rating value={rev.rating} size="sm" />
                      <span className="text-xs text-stone-400">• {rev.date}</span>
                    </div>
                  </div>
                </div>

                {rev.verifiedPurchase && (
                  <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Verified Reader
                  </span>
                )}
              </div>

              <h5 className="text-sm font-semibold text-stone-800">{rev.title}</h5>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{rev.comment}</p>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleVoteHelpful(rev.id)}
                  className={`text-xs px-2.5 py-1 rounded-md border flex items-center gap-1.5 transition-colors ${
                    helpfulVotes[rev.id]
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-stone-200 text-stone-500 hover:bg-stone-50'
                  }`}
                >
                  <ThumbsUp className="w-3 h-3" />
                  <span>Helpful ({rev.likesCount})</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write Review Modal */}
      <Modal
        isOpen={isWriteModalOpen}
        onClose={() => setIsWriteModalOpen(false)}
        title="Share Your Book Review"
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
              Your Rating:
            </label>
            <Rating
              value={newRating}
              size="lg"
              interactive
              onChange={setNewRating}
              showNumber
            />
          </div>

          <Input
            label="Your Name or Nickname"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="e.g. Charlotte Bronte"
            required
          />

          <Input
            label="Review Headline"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. An inspiring and thought-provoking journey"
            required
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider">
              Review Content
            </label>
            <textarea
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you love about this book? How was the writing style, plot, or key takeaways?"
              className="w-full rounded-lg border border-stone-300 p-3 text-sm text-stone-900 placeholder-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsWriteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isSubmitting}>
              Submit Review
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
