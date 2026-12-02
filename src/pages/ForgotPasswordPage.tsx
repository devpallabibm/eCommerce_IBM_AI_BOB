import React from 'react';
import { ForgotPasswordForm } from '../components/auth/ForgotPasswordForm';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const ForgotPasswordPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Sign In', path: '/login' }, { label: 'Reset Password' }]} />
      <div className="flex justify-center items-center py-6 sm:py-12">
        <ForgotPasswordForm />
      </div>
    </div>
  );
};
