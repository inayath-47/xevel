export interface SupportTopic {
  id: string
  title: string
  description: string
  shortLabel: string
  icon: string
  details: string
}

export const SUPPORT_TOPICS: SupportTopic[] = [
  {
    id: 'orders',
    title: 'Orders & Delivery',
    shortLabel: 'Orders',
    icon: 'package',
    description: 'Track orders, shipping and delivery questions',
    details:
      'Orders above ₹999 qualify for free express shipping across India. Same-day local dispatch is available in Rajahmundry for orders placed before 4:00 PM.',
  },
  {
    id: 'repair',
    title: 'Device Repair',
    shortLabel: 'Repair',
    icon: 'wrench',
    description: 'Book, update or check your repair status',
    details:
      'Track your live repair request inside My Account > Repair Requests, or book a walk-in/mail-in slot on our Device Repair page.',
  },
  {
    id: 'warranty',
    title: 'Warranty',
    shortLabel: 'Warranty',
    icon: 'shield-check',
    description: 'Repair warranty, product warranty and coverage',
    details:
      'XEVEL accessories carry a 6 to 12 month replacement warranty. Smartphone repairs carry up to 90 days warranty against part or workmanship defects.',
  },
  {
    id: 'returns',
    title: 'Returns & Refunds',
    shortLabel: 'Returns',
    icon: 'rotate-ccw',
    description: 'Return requests, eligibility and refund status',
    details:
      'Unused accessories in original packaging can be returned within 7 days of delivery. Refunds are credited to the original UPI/card within 3-5 business days.',
  },
  {
    id: 'payments',
    title: 'Payments',
    shortLabel: 'Payments',
    icon: 'credit-card',
    description: 'Payment methods, failures and billing support',
    details:
      'We accept UPI (GPay, PhonePe, Paytm), VISA, Mastercard, RuPay cards, and Netbanking via 256-bit SSL encrypted checkout.',
  },
  {
    id: 'account',
    title: 'Account & Profile',
    shortLabel: 'Account',
    icon: 'user',
    description: 'Login, order history, addresses and more',
    details:
      'Sign in quickly via Mobile OTP, Email OTP, or Google to manage your saved Rajahmundry/India addresses, orders, wishlist, and repair tickets.',
  },
]

export const SUPPORT_FAQS = [
  {
    question: 'How can I track my order?',
    answer:
      'Log in to My Account and open "My Orders" to see live order status (Processing, Shipped, Delivered) and tracking updates.',
  },
  {
    question: 'What is the warranty on repairs?',
    answer:
      'We provide up to 90 days warranty on eligible display, battery, charging port, and component repairs performed by XEVEL technicians. Physical or liquid damage after repair is excluded.',
  },
  {
    question: 'How do I book a device repair?',
    answer:
      'Visit the Device Repair page, pick your repair type and smartphone model, choose Walk-in Service (Rajahmundry) or Mail-in Repair, and submit your request in under a minute.',
  },
  {
    question: 'What is your return and refund policy?',
    answer:
      'All unopened or defective XEVEL accessories are covered by a 7-day easy return & replacement policy from the date of delivery.',
  },
  {
    question: 'Which payment methods do you accept?',
    answer:
      'You can pay seamlessly using UPI, Credit/Debit Cards (VISA, Mastercard, RuPay), Netbanking, or pay at our Rajahmundry service counter for walk-in repairs.',
  },
]
