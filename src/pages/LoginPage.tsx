import React from 'react';
import { LoginForm } from '../components/auth/LoginForm';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const LoginPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Sign In' }]} />
      <div className="flex justify-center items-center py-6 sm:py-12">
        <LoginForm />
      </div>
    </div>
  );
};
