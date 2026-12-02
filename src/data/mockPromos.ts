import { PromoCode } from '../types';

export const mockPromos: PromoCode[] = [
  {
    code: 'WELCOME10',
    discountType: 'percentage',
    discountValue: 10,
    description: '10% off on your entire purchase for new readers',
  },
  {
    code: 'BOOKWORM20',
    discountType: 'percentage',
    discountValue: 20,
    minPurchaseAmount: 40,
    description: '20% off on orders above $40',
  },
  {
    code: 'SAVE5',
    discountType: 'fixed',
    discountValue: 5,
    minPurchaseAmount: 25,
    description: '$5 off on orders above $25',
  },
  {
    code: 'SUMMER25',
    discountType: 'percentage',
    discountValue: 25,
    minPurchaseAmount: 60,
    description: '25% off summer book club selection on orders $60+',
  },
];
