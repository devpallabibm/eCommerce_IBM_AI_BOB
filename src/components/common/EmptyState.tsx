import React from 'react';
import { BookOpen, SearchX, ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './Button';

export interface EmptyStateProps {
  type?: 'cart' | 'search' | 'wishlist' | 'orders' | 'general';
  title: string;
  description: string;
  actionText?: string;
  actionLink?: string;
  onActionClick?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type = 'general',
  title,
  description,
  actionText = 'Explore Bookstore',
  actionLink = '/books',
  onActionClick,
}) => {
  const icons = {
    cart: <ShoppingBag className="w-12 h-12 text-stone-400 stroke-[1.5]" />,
    search: <SearchX className="w-12 h-12 text-stone-400 stroke-[1.5]" />,
    wishlist: <Heart className="w-12 h-12 text-stone-400 stroke-[1.5]" />,
    orders: <BookOpen className="w-12 h-12 text-stone-400 stroke-[1.5]" />,
    general: <BookOpen className="w-12 h-12 text-stone-400 stroke-[1.5]" />,
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 sm:p-12 bg-white rounded-2xl border border-stone-200/80 shadow-sm max-w-md mx-auto my-8 animate-fade-in">
      <div className="w-20 h-20 rounded-full bg-stone-100 flex items-center justify-center mb-5 ring-8 ring-stone-50">
        {icons[type]}
      </div>
      <h3 className="text-xl font-bold text-stone-900 font-serif mb-2">{title}</h3>
      <p className="text-sm text-stone-500 mb-6 leading-relaxed max-w-sm">{description}</p>

      {actionText && (
        actionLink ? (
          <Link to={actionLink}>
            <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
              {actionText}
            </Button>
          </Link>
        ) : (
          <Button variant="primary" onClick={onActionClick}>
            {actionText}
          </Button>
        )
      )}
    </div>
  );
};
