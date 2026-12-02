import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, Address } from '../types';
import { authService } from '../services/authService';
import { useToast } from './ToastContext';
import { generateId } from '../utils/helpers';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (name: string, email: string, pass: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateUser: (updatedData: Partial<User>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { success, info, error } = useToast();

  useEffect(() => {
    const initAuth = async () => {
      try {
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
      } catch (err) {
        console.error('Failed to restore auth session:', err);
      } finally {
        setIsLoading(false);
      }
    };
    initAuth();
  }, []);

  const login = useCallback(
    async (email: string, pass: string): Promise<boolean> => {
      setIsLoading(true);
      try {
        const loggedUser = await authService.login(email, pass);
        setUser(loggedUser);
        success('Welcome back!', `Logged in as ${loggedUser.name}`);
        return true;
      } catch (err) {
        error('Login Failed', 'Please verify your credentials and try again.');
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [success, error]
  );

  const register = useCallback(
    async (name: string, email: string, pass: string): Promise<boolean> => {
      setIsLoading(true);
      try {
        const newUser = await authService.register(name, email, pass);
        setUser(newUser);
        success('Account Created', `Welcome to BookHaven, ${newUser.name}!`);
        return true;
      } catch (err) {
        error('Registration Failed', 'An error occurred during account creation.');
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [success, error]
  );

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await authService.logout();
      setUser(null);
      info('Logged out', 'You have been safely signed out of your account.');
    } finally {
      setIsLoading(false);
    }
  }, [info]);

  const updateUser = useCallback((updatedData: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...updatedData };
      localStorage.setItem('bookhaven_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addAddress = useCallback((addressData: Omit<Address, 'id'>) => {
    setUser((prev) => {
      if (!prev) return null;
      const newAddress: Address = {
        ...addressData,
        id: generateId('addr'),
        isDefault: prev.addresses.length === 0 ? true : addressData.isDefault,
      };

      let addresses = [...prev.addresses];
      if (newAddress.isDefault) {
        addresses = addresses.map((a) => ({ ...a, isDefault: false }));
      }
      addresses.push(newAddress);

      const updated = { ...prev, addresses };
      localStorage.setItem('bookhaven_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeAddress = useCallback((addressId: string) => {
    setUser((prev) => {
      if (!prev) return null;
      const addresses = prev.addresses.filter((a) => a.id !== addressId);
      const updated = { ...prev, addresses };
      localStorage.setItem('bookhaven_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const setDefaultAddress = useCallback((addressId: string) => {
    setUser((prev) => {
      if (!prev) return null;
      const addresses = prev.addresses.map((a) => ({
        ...a,
        isDefault: a.id === addressId,
      }));
      const updated = { ...prev, addresses };
      localStorage.setItem('bookhaven_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateUser,
        addAddress,
        removeAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
