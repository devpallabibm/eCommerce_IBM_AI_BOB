import { CartItem } from './cart';
import { Address } from './user';

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export type PaymentMethod = 'credit_card' | 'paypal' | 'apple_pay' | 'cash_on_delivery';

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  items: CartItem[];
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  tax: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
  trackingNumber?: string;
}

export interface CheckoutFormData {
  // Contact
  email: string;
  phone: string;
  
  // Shipping Address
  firstName: string;
  lastName: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  
  // Shipping Method
  shippingMethod: 'standard' | 'express' | 'overnight';
  
  // Payment
  paymentMethod: PaymentMethod;
  cardNumber?: string;
  cardHolder?: string;
  expiryDate?: string;
  cvv?: string;
  savePaymentInfo?: boolean;
  saveAddress?: boolean;
}
