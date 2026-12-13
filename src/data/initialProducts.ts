import { Product, Coupon, Review } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-ebel-25mm',
    name: 'EBEL Sport Classic 25mm Diamond Mother-of-Pearl',
    brand: 'EBEL',
    category: 'Luxury Watches',
    subcategory: 'Swiss Luxury Quartz',
    originalPrice: 19999,
    discountedPrice: 10100,
    originalPriceAED: 899,
    priceAED: 449,
    discountPercentage: 50,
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
  },
  {
    id: 'prod-gucci-ladies',
    name: 'GUCCI Ladies Size Diamond Bezel Watch',
    brand: 'GUCCI',
    category: "Women's Watches",
    subcategory: 'Swiss Luxury Quartz',
    originalPrice: 11200,
    discountedPrice: 5600,
    originalPriceAED: 499,
    priceAED: 249,
    discountPercentage: 50,
    rating: 4.9,
    ratingCount: 215,
    reviewCount: 0,
    images: [
      '/watches/gucci-ladies-white.jpg',
      '/watches/gucci-ladies-gold.jpg',
      '/watches/gucci-ladies-green.jpg',
      '/watches/gucci-ladies-black.jpg'
    ],
    sizes: ['Ladies Size'],
    colors: [
      { name: 'White', hex: '#F7F7F5', image: '/watches/gucci-ladies-white.jpg' },
      { name: 'Gold', hex: '#D4AF37', image: '/watches/gucci-ladies-gold.jpg' },
      { name: 'Green', hex: '#4B6435', image: '/watches/gucci-ladies-green.jpg' },
      { name: 'Black', hex: '#1A1A1A', image: '/watches/gucci-ladies-black.jpg' }
    ],
    stock: 25,
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: true,
    isTopDeal: true,
    description:
      'Refined GUCCI Ladies Size timepiece featuring a signature horizontal-ribbed GG motif dial framed by a crystal-set bezel and an integrated gold-tone link bracelet with engraved clasp. Available in White, Gold, Green, and Black dial finishes.',
    watchType: 'Swiss Made • Ladies Size',
    dialColor: 'White / Gold / Green / Black',
    strapMaterial: 'Gold-Tone Integrated Link Bracelet',
    caseMaterial: 'Gold-Tone Case • Diamond-Set Bezel',
    availability: 'In Stock (Ships in 24 Hours)',
    fabric: 'Stainless Steel Gold Tone, Sapphire Crystal',
    fit: 'Ladies Size • Integrated Butterfly Clasp',
    pattern: 'Signature GG Motif Dial with Crystal Bezel',
    occasion: 'Luxury Everyday Wear & Evening Formals',
    care: 'Wipe with soft microfiber cloth after wear.',
    specifications: {
      'Brand': 'GUCCI (Swiss Made)',
      'Size': 'Ladies Size',
      'Dial Options': 'White, Gold, Green, Black',
      'Bezel': 'Diamond-Set Bezel',
      'Bracelet': 'Integrated Gold-Tone Link Bracelet with GUCCI Clasp',
      'Water Resistance': '3 ATM'
    },
    createdAt: '2026-12-12T22:00:00Z'
  },
  {
    id: 'prod-gucci-ladies-twotone',
    name: 'GUCCI Ladies Size Two-Tone Diamond Bezel Watch',
    brand: 'GUCCI',
    category: "Women's Watches",
    subcategory: 'Swiss Luxury Quartz',
    originalPrice: 11200,
    discountedPrice: 5600,
    originalPriceAED: 499,
    priceAED: 249,
    discountPercentage: 50,
    rating: 4.9,
    ratingCount: 190,
    reviewCount: 0,
    images: [
      '/watches/gucci-twotone-white.jpg',
      '/watches/gucci-twotone-gold.jpg',
      '/watches/gucci-twotone-green.jpg',
      '/watches/gucci-twotone-black.jpg'
    ],
    sizes: ['Ladies Size'],
    colors: [
      { name: 'White', hex: '#F7F7F5', image: '/watches/gucci-twotone-white.jpg' },
      { name: 'Gold', hex: '#D4AF37', image: '/watches/gucci-twotone-gold.jpg' },
      { name: 'Green', hex: '#4B6435', image: '/watches/gucci-twotone-green.jpg' },
      { name: 'Black', hex: '#1A1A1A', image: '/watches/gucci-twotone-black.jpg' }
    ],
    stock: 25,
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: true,
    isTopDeal: true,
    description:
      'Elegant GUCCI Ladies Size two-tone timepiece pairing brushed stainless steel and gold-tone centre links with a diamond-set bezel and signature horizontal-ribbed GG motif dial. Available in White, Gold, Green, and Black dial finishes.',
    watchType: 'Swiss Made • Ladies Size',
    dialColor: 'White / Gold / Green / Black',
    strapMaterial: 'Two-Tone Steel & Gold Link Bracelet',
    caseMaterial: 'Two-Tone Steel Case • Diamond-Set Bezel',
    availability: 'In Stock (Ships in 24 Hours)',
    fabric: 'Stainless Steel & Gold Tone, Sapphire Crystal',
    fit: 'Ladies Size • Integrated Butterfly Clasp',
    pattern: 'Signature GG Motif Dial with Crystal Bezel',
    occasion: 'Luxury Everyday Wear & Evening Formals',
    care: 'Wipe with soft microfiber cloth after wear.',
    specifications: {
      'Brand': 'GUCCI (Swiss Made)',
      'Size': 'Ladies Size',
      'Dial Options': 'White, Gold, Green, Black',
      'Bezel': 'Diamond-Set Bezel',
      'Bracelet': 'Two-Tone Steel & Gold Link Bracelet with GUCCI Clasp',
      'Water Resistance': '3 ATM'
    },
    createdAt: '2026-12-12T22:20:00Z'
  },
  {
    id: 'prod-gucci-ladies-silver',
    name: 'GUCCI Ladies Size Silver Steel Diamond Bezel Watch',
    brand: 'GUCCI',
    category: "Women's Watches",
    subcategory: 'Swiss Luxury Quartz',
    originalPrice: 11200,
    discountedPrice: 5600,
    originalPriceAED: 499,
    priceAED: 249,
    discountPercentage: 50,
    rating: 4.9,
    ratingCount: 175,
    reviewCount: 0,
    images: [
      '/watches/gucci-silver-white.jpg',
      '/watches/gucci-silver-blue.jpg',
      '/watches/gucci-silver-green.jpg',
      '/watches/gucci-silver-black.jpg'
    ],
    sizes: ['Ladies Size'],
    colors: [
      { name: 'White', hex: '#F7F7F5', image: '/watches/gucci-silver-white.jpg' },
      { name: 'Blue', hex: '#2B5B84', image: '/watches/gucci-silver-blue.jpg' },
      { name: 'Green', hex: '#4B6435', image: '/watches/gucci-silver-green.jpg' },
      { name: 'Black', hex: '#1A1A1A', image: '/watches/gucci-silver-black.jpg' }
    ],
    stock: 25,
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: true,
    isTopDeal: true,
    description:
      'Sleek GUCCI Ladies Size timepiece crafted in brushed silver stainless steel with a diamond-set bezel and signature horizontal-ribbed GG motif dial. Available in White, Blue, Green, and Black dial finishes.',
    watchType: 'Swiss Made • Ladies Size',
    dialColor: 'White / Blue / Green / Black',
    strapMaterial: 'Brushed Silver Stainless Steel Bracelet',
    caseMaterial: 'Brushed Steel Case • Diamond-Set Bezel',
    availability: 'In Stock (Ships in 24 Hours)',
    fabric: '316L Stainless Steel, Sapphire Crystal',
    fit: 'Ladies Size • Integrated Butterfly Clasp',
    pattern: 'Signature GG Motif Dial with Crystal Bezel',
    occasion: 'Luxury Everyday Wear & Evening Formals',
    care: 'Wipe with soft microfiber cloth after wear.',
    specifications: {
      'Brand': 'GUCCI (Swiss Made)',
      'Size': 'Ladies Size',
      'Dial Options': 'White, Blue, Green, Black',
      'Bezel': 'Diamond-Set Bezel',
      'Bracelet': 'Brushed Silver Steel Link Bracelet with GUCCI Clasp',
      'Water Resistance': '5 ATM'
    },
    createdAt: '2026-12-12T22:22:00Z'
  },
  {
    id: 'prod-hublot-33mm',
    name: 'HUBLOT Big Bang 33mm Mini Size',
    brand: 'HUBLOT',
    category: "Men's Watches",
    subcategory: 'Swiss Luxury Quartz',
    originalPrice: 13478,
    discountedPrice: 6728,
    originalPriceAED: 599,
    priceAED: 299,
    discountPercentage: 50,
    rating: 4.9,
    ratingCount: 210,
    reviewCount: 0,
    images: [
      '/watches/hublot-33mm-blue.jpg',
      '/watches/hublot-33mm-green.jpg',
      '/watches/hublot-33mm-black.jpg',
      '/watches/hublot-33mm-green-croc.jpg'
    ],
    sizes: ['33mm'],
    colors: [
      { name: 'Blue', hex: '#1E4D8C', image: '/watches/hublot-33mm-blue.jpg' },
      { name: 'Green', hex: '#4B6435', image: '/watches/hublot-33mm-green.jpg' },
      { name: 'Black', hex: '#1A1A1A', image: '/watches/hublot-33mm-black.jpg' },
      { name: 'Green Crocodile', hex: '#5A6E2E', image: '/watches/hublot-33mm-green-croc.jpg' }
    ],
    stock: 25,
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: true,
    isTopDeal: true,
    description:
      'HUBLOT Big Bang 33mm Mini Size men\'s timepiece crafted in brushed stainless steel with a diamond-set bezel, date window, and deployant clasp. Available in Blue, Green, and Black ribbed rubber straps plus an exclusive Green Crocodile leather strap option.',
    watchType: 'Swiss Made • 33mm Mini Size',
    dialColor: 'Blue / Green / Black',
    strapMaterial: 'Ribbed Rubber / Crocodile Leather Strap',
    caseMaterial: '33mm Brushed Steel • Diamond Bezel',
    availability: 'In Stock (Ships in 24 Hours)',
    fabric: 'Stainless Steel, Sapphire Crystal, Rubber & Alligator-Grain Leather',
    fit: '33mm Mini Size • HUBLOT Deployant Clasp',
    pattern: 'Signature 6 H-Screw Diamond Bezel',
    occasion: 'Sport Luxury, Everyday Wear & Evening Formals',
    care: 'Wipe with soft microfiber cloth after wear.',
    specifications: {
      'Brand': 'HUBLOT (Geneve • Big Bang)',
      'Case Diameter': '33mm Mini Size',
      'Colours': 'Blue, Green, Black',
      'Strap Options': 'Ribbed Rubber & Green Crocodile Leather',
      'Bezel': 'Diamond-Set Steel Bezel with 6 Signature Screws',
      'Crystal': 'Scratch-Resistant Sapphire Crystal'
    },
    createdAt: '2026-12-13T22:20:00Z'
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
