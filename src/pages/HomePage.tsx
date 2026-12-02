import React, { useEffect, useState } from 'react';
import { HeroBanner } from '../components/home/HeroBanner';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { FeaturedSection } from '../components/home/FeaturedSection';
import { BestsellerCarousel } from '../components/home/BestsellerCarousel';
import { PromoBanner } from '../components/home/PromoBanner';
import { Testimonials } from '../components/home/Testimonials';
import { Newsletter } from '../components/home/Newsletter';
import { bookService } from '../services/bookService';
import { Book, CategoryInfo } from '../types';

export const HomePage: React.FC = () => {
  const [categories, setCategories] = useState<CategoryInfo[]>([]);
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
  const [bestsellerBooks, setBestsellerBooks] = useState<Book[]>([]);
  const [newArrivals, setNewArrivals] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [cats, feat, best, news] = await Promise.all([
          bookService.getCategories(),
          bookService.getFeaturedBooks(),
          bookService.getBestsellerBooks(),
          bookService.getNewArrivals(),
        ]);
        setCategories(cats);
        setFeaturedBooks(feat);
        setBestsellerBooks(best);
        setNewArrivals(news);
      } catch (error) {
        console.error('Error loading home data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadHomeData();
  }, []);

  return (
    <div className="space-y-6">
      {/* 1. Hero Banner */}
      <HeroBanner />

      {/* 2. Categories Grid */}
      <CategoryGrid categories={categories} />

      {/* 3. Featured & Tabbed Selections */}
      <FeaturedSection
        featuredBooks={featuredBooks}
        bestsellerBooks={bestsellerBooks}
        newArrivals={newArrivals}
      />

      {/* 4. Promotional Banner */}
      <PromoBanner />

      {/* 5. Bestsellers Carousel */}
      <BestsellerCarousel books={bestsellerBooks} />

      {/* 6. Testimonials */}
      <Testimonials />

      {/* 7. Newsletter Signup */}
      <Newsletter />
    </div>
  );
};
