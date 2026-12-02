import React from 'react';
import { RegisterForm } from '../components/auth/RegisterForm';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const RegisterPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Create Account' }]} />
      <div className="flex justify-center items-center py-6 sm:py-12">
        <RegisterForm />
      </div>
    </div>
  );
};
