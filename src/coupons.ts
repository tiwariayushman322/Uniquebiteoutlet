export interface Coupon {
  code: string;
  minOrder: number;
  label: string;
  /** Returns the discount in rupees for a given subtotal. */
  discountFor: (subtotal: number) => number;
}

/** The only coupons accepted at checkout. */
export const COUPONS: Coupon[] = [
  {
    code: 'BITE10',
    minOrder: 149,
    label: '₹10 off above ₹149',
    discountFor: () => 10,
  },
  {
    code: 'PIZZA15',
    minOrder: 249,
    label: '₹15 off above ₹249',
    discountFor: () => 15,
  },
  {
    code: 'CHEESE20',
    minOrder: 349,
    label: '₹20 off above ₹349',
    discountFor: () => 20,
  },
  {
    code: 'LOVE150',
    minOrder: 999,
    label: '₹150 off above ₹999',
    discountFor: () => 150,
  },
  {
    code: 'AGAIN50',
    minOrder: 299,
    label: '₹50 off next order above ₹299',
    discountFor: () => 50,
  },
];

export type CouponResult =
  | { ok: true; coupon: Coupon; discount: number }
  | { ok: false; reason: 'invalid' | 'minimum'; minOrder?: number };

/** Validates a coupon code against the cart subtotal. */
export function applyCoupon(rawCode: string, subtotal: number): CouponResult {
  const code = rawCode.trim().toUpperCase();
  const coupon = COUPONS.find((c) => c.code === code);
  if (!coupon) return { ok: false, reason: 'invalid' };
  if (subtotal < coupon.minOrder) {
    return { ok: false, reason: 'minimum', minOrder: coupon.minOrder };
  }
  return { ok: true, coupon, discount: coupon.discountFor(subtotal) };
}
