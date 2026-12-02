import { User } from '../types';
import { delay, generateId } from '../utils/helpers';

const DEMO_USER: User = {
  id: 'usr-demo-101',
  name: 'Eleanor Sterling',
  email: 'eleanor.sterling@example.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  phone: '+1 (555) 234-5678',
  createdAt: '2024-01-15',
  addresses: [
    {
      id: 'addr-1',
      fullName: 'Eleanor Sterling',
      street: '742 Evergreen Terrace',
      apartment: 'Apt 4B',
      city: 'Portland',
      state: 'OR',
      postalCode: '97201',
      country: 'United States',
      phone: '+1 (555) 234-5678',
      isDefault: true,
    },
  ],
};

export const authService = {
  async login(email: string, _password: string): Promise<User> {
    await delay(450);
    // Persist session token in localStorage
    localStorage.setItem('bookhaven_auth_token', 'mock_jwt_token_' + Date.now());
    localStorage.setItem('bookhaven_user', JSON.stringify({ ...DEMO_USER, email }));
    return { ...DEMO_USER, email };
  },

  async register(name: string, email: string, _password: string): Promise<User> {
    await delay(500);
    const newUser: User = {
      id: generateId('usr'),
      name,
      email,
      avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200`,
      createdAt: new Date().toISOString(),
      addresses: [],
    };
    localStorage.setItem('bookhaven_auth_token', 'mock_jwt_token_' + Date.now());
    localStorage.setItem('bookhaven_user', JSON.stringify(newUser));
    return newUser;
  },

  async logout(): Promise<void> {
    await delay(150);
    localStorage.removeItem('bookhaven_auth_token');
    localStorage.removeItem('bookhaven_user');
  },

  async getCurrentUser(): Promise<User | null> {
    const saved = localStorage.getItem('bookhaven_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  },

  async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    await delay(400);
    return {
      success: true,
      message: `Password reset instructions have been dispatched to ${email}. Please check your inbox.`,
    };
  },
};
