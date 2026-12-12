import { Product, Coupon, Review } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-ebel-25mm',
    name: 'EBEL Sport Classic 25mm Diamond Mother-of-Pearl',
    brand: 'EBEL',
    category: "Women's Watches",
    subcategory: 'Swiss Luxury Quartz',
    originalPrice: 28999,
    discountedPrice: 14999,
    originalPriceAED: 1280,
    priceAED: 660,
    discountPercentage: 48,
    rating: 4.9,
    ratingCount: 340,
    reviewCount: 0,
    images: [
      '/watches/ebel-25mm-silver.jpg',
      '/watches/ebel-25mm-gold.jpg'
    ],
    sizes: ['25mm'],
    colors: [
      { name: 'Silver', hex: '#D9DCE0', image: '/watches/ebel-25mm-silver.jpg' },
      { name: 'Gold', hex: '#D4AF37', image: '/watches/ebel-25mm-gold.jpg' }
    ],
    stock: 20,
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: true,
    isTopDeal: true,
    description:
      'Iconic EBEL 25mm timepiece featuring a luminous mother-of-pearl dial set with diamond hour markers and Roman numerals, framed by a diamond-encrusted bezel and the signature brushed wave-link bracelet. Available in Two-Tone Silver and Full Gold finishes.',
    watchType: 'Swiss Made • 25mm',
    dialColor: 'Mother-of-Pearl Diamond',
    strapMaterial: 'Signature Wave Link Bracelet',
    caseMaterial: '25mm Brushed Case • Diamond Bezel',
    availability: 'In Stock (Ships in 24 Hours)',
    fabric: 'Stainless Steel / Gold Tone, Sapphire Crystal, Mother-of-Pearl',
    fit: '25mm Case Diameter • Slim Profile',
    pattern: 'Signature Wave Link Bracelet with Diamond Bezel',
    occasion: 'Luxury Everyday Wear & Evening Formals',
    care: 'Wipe with soft microfiber cloth after wear.',
    specifications: {
      'Brand': 'EBEL (Swiss Made)',
      'Case Diameter': '25mm',
      'Dial': 'White Mother-of-Pearl with Diamond Indices & Roman Numerals',
      'Bezel': 'Diamond-Set Bezel with 5 Signature Screws',
      'Bracelet': 'Integrated Wave Link Bracelet (Silver / Gold)',
      'Crystal': 'Scratch-Resistant Sapphire Crystal'
    },
    createdAt: '2026-12-12T08:00:00Z'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'VELMIRA10',
    discountType: 'percentage',
    value: 10,
    valueAED: 10,
    minOrderValue: 5000,
    minOrderValueAED: 220,
    maxDiscount: 2500,
    description: '10% off on your timepiece curation',
    expiryDate: '2027-12-31'
  },
  {
    code: 'HOROLOGYVIP',
    discountType: 'flat',
    value: 2000,
    valueAED: 90,
    minOrderValue: 15000,
    minOrderValueAED: 650,
    description: 'Flat ₹2,000 / AED 90 VIP atelier discount',
    expiryDate: '2027-12-31'
  },
  {
    code: 'DUBAIPRIVE',
    discountType: 'percentage',
    value: 15,
    valueAED: 15,
    minOrderValue: 20000,
    minOrderValueAED: 880,
    maxDiscount: 5000,
    description: '15% off GCC and UAE private appointments',
    expiryDate: '2027-12-31'
  }
];

export const INITIAL_REVIEWS: Review[] = [];
