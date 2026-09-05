// PLACEHOLDER PRICING — replace with real membership pricing.
export type Plan = { name: string; price: string; period: string; features: string[]; highlighted?: boolean }

export const PLANS: Plan[] = [
  { name: 'Basic', price: '[INSERT PRICE]', period: 'per month', features: ['Gym floor access', 'Locker access', 'Selected group classes', 'Standard hours access'] },
  { name: 'Pro', price: '[INSERT PRICE]', period: 'per month', highlighted: true, features: ['Full gym access', 'All group classes included', 'Training assessment', 'Extended hours access', 'Guest passes (2/month)'] },
  { name: 'Elite', price: '[INSERT PRICE]', period: 'per month', features: ['Unlimited 24/7 access', 'All group classes included', 'Monthly personal training session', 'Nutrition guidance', 'Recovery suite access', 'Unlimited guest passes'] },
]
