import { CartItem, Order, PromoCode } from '../types';
import { mockPromos } from '../data/mockPromos';
import { delay, generateId } from '../utils/helpers';

const ORDERS_STORAGE_KEY = 'bookhaven_orders';

export const orderService = {
  /**
   * Validate a promotional voucher code
   */
  async validatePromo(code: string, currentSubtotal: number): Promise<{ valid: boolean; promo?: PromoCode; message: string }> {
    await delay(300);
    const cleanCode = code.toUpperCase().trim();
    const promo = mockPromos.find((p) => p.code === cleanCode);

    if (!promo) {
      return { valid: false, message: 'Invalid or expired promotional code.' };
    }

    if (promo.minPurchaseAmount && currentSubtotal < promo.minPurchaseAmount) {
      return {
        valid: false,
        message: `This promo requires a minimum purchase of $${promo.minPurchaseAmount.toFixed(2)}.`,
      };
    }

    return {
      valid: true,
      promo,
      message: `Promo code ${promo.code} applied! (${promo.description})`,
    };
  },

  /**
   * Create and store completed checkout order
   */
  async createOrder(orderData: Omit<Order, 'id' | 'orderNumber' | 'status' | 'createdAt' | 'estimatedDelivery'>): Promise<Order> {
    await delay(600);
    
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 4);

    const newOrder: Order = {
      ...orderData,
      id: generateId('ord'),
      orderNumber: `BH-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'Processing',
      createdAt: new Date().toISOString(),
      estimatedDelivery: deliveryDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      trackingNumber: `TRK-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
    };

    // Save to local storage for order history
    const existingOrders = this.getUserOrders();
    existingOrders.unshift(newOrder);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(existingOrders));

    return newOrder;
  },

  /**
   * Get orders from local storage
   */
  getUserOrders(): Order[] {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  },

  /**
   * Get order by ID
   */
  async getOrderById(orderId: string): Promise<Order | null> {
    await delay(200);
    const orders = this.getUserOrders();
    return orders.find((o) => o.id === orderId || o.orderNumber === orderId) || null;
  },
};
