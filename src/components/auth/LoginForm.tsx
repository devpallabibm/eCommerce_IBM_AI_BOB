import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, Sparkles } from 'lucide-react';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import { validateEmail } from '../../utils/validators';

export const LoginForm: React.FC<{ onSuccessRedirect?: string }> = ({
  onSuccessRedirect = '/profile',
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleQuickFill = () => {
    setEmail('eleanor.sterling@example.com');
    setPassword('BookLover2024!');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string } = {};

    if (!validateEmail(email)) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!password) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const ok = await login(email, password);
    if (ok) {
      navigate(onSuccessRedirect);
    }
  };

  return (
    <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/80 shadow-md space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-bold text-stone-900 font-serif">Welcome Back</h2>
        <p className="text-xs text-stone-500">Sign in to your BookHaven account</p>
      </div>

      {/* Demo Credentials Quick Pill */}
      <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs flex items-center justify-between">
        <span className="text-emerald-800 font-medium">Demo Reader Account</span>
        <button
          type="button"
          onClick={handleQuickFill}
          className="text-emerald-700 font-bold hover:underline flex items-center gap-1"
        >
          <Sparkles className="w-3.5 h-3.5" /> Auto-fill
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@example.com"
          leftIcon={<Mail className="w-4 h-4" />}
          error={errors.email}
          required
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          leftIcon={<Lock className="w-4 h-4" />}
          error={errors.password}
          required
        />

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-1.5 cursor-pointer text-stone-600">
            <input
              type="checkbox"
              defaultChecked
              className="w-3.5 h-3.5 text-emerald-600 rounded border-stone-300"
            />
            <span>Remember me</span>
          </label>
          <Link
            to="/forgot-password"
            className="text-emerald-700 hover:text-emerald-800 font-semibold"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full justify-center"
          isLoading={isLoading}
          leftIcon={<LogIn className="w-4 h-4" />}
        >
          Sign In
        </Button>
      </form>

      <div className="text-center pt-2 border-t border-stone-100 text-xs text-stone-500">
        Don't have an account yet?{' '}
        <Link to="/register" className="font-bold text-emerald-700 hover:underline">
          Create an Account
        </Link>
      </div>
    </div>
  );
};
