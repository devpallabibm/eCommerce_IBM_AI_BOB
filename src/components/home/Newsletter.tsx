import React, { useState } from 'react';
import { Mail, CheckCircle2, Send, Sparkles } from 'lucide-react';
import { Button } from '../common/Button';
import { useToast } from '../../context/ToastContext';
import { validateEmail } from '../../utils/validators';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { success, warning } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      warning('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
      success('Subscribed!', 'Welcome to the BookHaven literary dispatch.');
    }, 400);
  };

  return (
    <section className="bg-stone-900 text-white rounded-3xl p-6 sm:p-10 lg:p-14 my-10 relative overflow-hidden shadow-xl border border-stone-800">
      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Weekly Literary Dispatch</span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif">
          Never Miss a Bestseller or Exclusive Author Q&A
        </h2>

        <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
          Subscribe for early access to signed first editions, seasonal reading challenges, author interviews, and 15% discount vouchers.
        </p>

        {isSubscribed ? (
          <div className="p-4 bg-emerald-900/60 border border-emerald-500/50 rounded-2xl flex items-center justify-center gap-2 text-emerald-300 text-xs font-bold animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>You're subscribed! Keep an eye on your inbox for reading inspiration.</span>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2">
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full pl-10 pr-4 py-3 text-xs bg-stone-800/90 text-white placeholder-stone-400 rounded-xl border border-stone-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                required
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="md"
              className="bg-emerald-500 hover:bg-emerald-600 text-stone-950 font-bold px-5 py-3"
              isLoading={isLoading}
              rightIcon={<Send className="w-3.5 h-3.5" />}
            >
              Subscribe
            </Button>
          </form>
        )}

        <p className="text-[11px] text-stone-500">
          We respect your privacy. Unsubscribe at any time with one click.
        </p>
      </div>
    </section>
  );
};
