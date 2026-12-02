import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, UserPlus, CheckCircle2 } from 'lucide-react';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import { validateEmail, validatePassword } from '../../utils/validators';

export const RegisterForm: React.FC<{ onSuccessRedirect?: string }> = ({
  onSuccessRedirect = '/profile',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
  }>({});
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
      terms?: string;
    } = {};

    if (!name.trim()) {
      newErrors.name = 'Full name is required.';
    }

    if (!validateEmail(email)) {
      newErrors.email = 'Please provide a valid email address.';
    }

    const passCheck = validatePassword(password);
    if (!passCheck.isValid) {
      newErrors.password = passCheck.message;
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!agreedToTerms) {
      newErrors.terms = 'You must accept the terms of service to proceed.';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const ok = await register(name, email, password);
    if (ok) {
      navigate(onSuccessRedirect);
    }
  };

  return (
    <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/80 shadow-md space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-bold text-stone-900 font-serif">Join BookHaven</h2>
        <p className="text-xs text-stone-500">Create an account and start your reading journey</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <Input
          label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Virginia Woolf"
          leftIcon={<UserIcon className="w-4 h-4" />}
          error={errors.name}
          required
        />

        <Input
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="virginia.woolf@example.com"
          leftIcon={<Mail className="w-4 h-4" />}
          error={errors.email}
          required
        />

        <Input
          label="Password (min 8 chars, 1 uppercase, 1 number)"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          leftIcon={<Lock className="w-4 h-4" />}
          error={errors.password}
          required
        />

        <Input
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="••••••••"
          leftIcon={<Lock className="w-4 h-4" />}
          error={errors.confirmPassword}
          required
        />

        <div className="pt-1">
          <label className="flex items-start gap-2 cursor-pointer text-xs text-stone-600">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="w-4 h-4 mt-0.5 text-emerald-600 rounded border-stone-300"
            />
            <span>
              I agree to BookHaven's{' '}
              <a href="#terms" className="text-emerald-700 underline">Terms of Service</a> and{' '}
              <a href="#privacy" className="text-emerald-700 underline">Privacy Policy</a>.
            </span>
          </label>
          {errors.terms && <p className="text-xs text-rose-600 mt-1">{errors.terms}</p>}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full justify-center mt-2"
          isLoading={isLoading}
          leftIcon={<UserPlus className="w-4 h-4" />}
        >
          Create Account
        </Button>
      </form>

      <div className="text-center pt-2 border-t border-stone-100 text-xs text-stone-500">
        Already have an account?{' '}
        <Link to="/login" className="font-bold text-emerald-700 hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
};
