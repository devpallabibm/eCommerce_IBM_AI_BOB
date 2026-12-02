import React from 'react';
import { Quote, Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "BookHaven's packaging and hardcover binding quality are unmatched. The curated recommendations helped me discover contemporary gems I would never have found elsewhere.",
      author: "Dr. Maya Lin",
      role: "Literary Critic & Essayist",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
      rating: 5,
    },
    {
      quote: "As an engineering leader, their Technology and Clean Architecture section is pure gold. Fast delivery and pristine book condition every single time.",
      author: "Alexei Volkov",
      role: "Principal Systems Architect",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      rating: 5,
    },
    {
      quote: "The reading community and verified review breakdown give an honest perspective on every book. My favorite indie bookstore on the web!",
      author: "Chloe Dubois",
      role: "Book Club Organizer",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
      rating: 5,
    },
  ];

  return (
    <section className="py-10 sm:py-14 border-t border-stone-200/80">
      <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
        <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
          Loved by Readers
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-serif">
          What Our Community Says
        </h2>
        <p className="text-xs sm:text-sm text-stone-500">
          Join over 50,000+ avid book lovers and authors around the globe
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-stone-700 italic leading-relaxed">
                "{item.quote}"
              </p>
            </div>

            <div className="flex items-center gap-3 pt-3 border-t border-stone-100">
              <img
                src={item.avatar}
                alt={item.author}
                className="w-10 h-10 rounded-full object-cover border border-stone-200"
              />
              <div>
                <h4 className="text-xs font-bold text-stone-900">{item.author}</h4>
                <p className="text-[11px] text-stone-400">{item.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
